import os
import time
from typing import List, Optional
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from dotenv import load_dotenv
import cohere
from qdrant_client import QdrantClient
from qdrant_client.http import models
import psycopg2
from psycopg2.extras import RealDictCursor

# Load environment variables
from pathlib import Path
env_path = Path(__file__).parent / '.env'
load_dotenv(dotenv_path=env_path)

# Initialize FastAPI app
app = FastAPI(title="RAG Chatbot Backend")

from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, set this to the specific frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configuration
COHERE_API_KEY = os.getenv("COHERE_API_KEY")
QDRANT_URL = os.getenv("QDRANT_URL")
QDRANT_API_KEY = os.getenv("QDRANT_API_KEY")
NEON_DB_URL = os.getenv("NEON_DB_URL")

if not all([COHERE_API_KEY, QDRANT_URL, QDRANT_API_KEY, NEON_DB_URL]):
    raise ValueError("Missing environment variables. Please check .env file.")

# Initialize Clients
co = cohere.Client(COHERE_API_KEY)
qdrant = QdrantClient(url=QDRANT_URL, api_key=QDRANT_API_KEY)

# Database Connection
def get_db_connection():
    return psycopg2.connect(NEON_DB_URL, cursor_factory=RealDictCursor)

def init_db():
    conn = get_db_connection()
    cur = conn.cursor()
    cur.execute("""
        CREATE TABLE IF NOT EXISTS chat_history (
            id SERIAL PRIMARY KEY,
            user_message TEXT NOT NULL,
            bot_response TEXT NOT NULL,
            timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
    """)
    conn.commit()
    cur.close()
    conn.close()

# Initialize DB on startup
# Note: In production, consider using lifespan events or a migration tool
try:
    init_db()
    print("Database initialized successfully.")
except Exception as e:
    print(f"Error initializing database: {e}")

# Data Models
class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    response: str
    context: List[str]

class Document(BaseModel):
    text: str
    metadata: Optional[dict] = {}

# Constants
COLLECTION_NAME = "knowledge_base"

# Ensure Qdrant collection exists
try:
    qdrant.get_collection(COLLECTION_NAME)
except Exception:
    qdrant.create_collection(
        collection_name=COLLECTION_NAME,
        vectors_config=models.VectorParams(size=1024, distance=models.Distance.COSINE), # Cohere embed-english-v3.0 is 1024
    )
    print(f"Created collection: {COLLECTION_NAME}")


@app.post("/ingest")
async def ingest_documents(documents: List[Document]):
    if not documents:
        raise HTTPException(status_code=400, detail="No documents provided")

    texts = [doc.text for doc in documents]
    
    # Generate embeddings
    try:
        embeddings = co.embed(texts=texts, model="embed-english-v3.0", input_type="search_document").embeddings
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Cohere embedding error: {str(e)}")

    points = [
        models.PointStruct(
            id=idx, # Simple indexing; in production use UUIDs
            vector=embedding,
            payload={"text": doc.text, **doc.metadata}
        )
        for idx, (doc, embedding) in enumerate(zip(documents, embeddings))
    ]

    try:
        qdrant.upsert(
            collection_name=COLLECTION_NAME,
            points=points
        )
    except Exception as e:
         raise HTTPException(status_code=500, detail=f"Qdrant upsert error: {str(e)}")

    return {"status": "success", "count": len(documents)}


@app.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    user_query = request.message

    # 1. Embed query
    try:
        query_embedding = co.embed(texts=[user_query], model="embed-english-v3.0", input_type="search_query").embeddings[0]
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Cohere embedding error: {str(e)}")

    # 2. Search Qdrant
    try:
        search_result = qdrant.query_points(
            collection_name=COLLECTION_NAME,
            query=query_embedding,
            limit=3
        ).points
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Qdrant search error: {str(e)}")

    context_texts = [hit.payload.get("text", "") for hit in search_result if hit.payload]
    context_str = "\n".join(context_texts)

    # 3. Generate Answer
    prompt = f"""
    Context:
    {context_str}

    Question: {user_query}

    Answer the question using the context above. If the answer is not in the context, say you don't know but try to be helpful.
    """

    try:
        response = co.chat(
            message=prompt,
            model="command-r-08-2024"
        )
        bot_reply = response.text
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Cohere generation error: {str(e)}")

    # 4. Save to History
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute(
            "INSERT INTO chat_history (user_message, bot_response) VALUES (%s, %s)",
            (user_query, bot_reply)
        )
        conn.commit()
        cur.close()
        conn.close()
    except Exception as e:
        print(f"Failed to save chat history: {e}")
        # Don't fail the request if history save fails

    return ChatResponse(response=bot_reply, context=context_texts)

@app.get("/history")
async def get_history():
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute("SELECT * FROM chat_history ORDER BY timestamp DESC LIMIT 20")
        rows = cur.fetchall()
        cur.close()
        conn.close()
        return rows
    except Exception as e:
         raise HTTPException(status_code=500, detail=f"Database error: {str(e)}")

from fastapi.responses import HTMLResponse

@app.get("/", response_class=HTMLResponse)
async def read_root():
    return """
    <!DOCTYPE html>
    <html>
    <head>
        <title>RAG Chatbot</title>
        <style>
            body { font-family: sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; }
            #chat-box { border: 1px solid #ccc; height: 400px; overflow-y: scroll; padding: 10px; margin-bottom: 10px; border-radius: 5px; }
            .user-msg { color: blue; margin: 5px 0; text-align: right; }
            .bot-msg { color: green; margin: 5px 0; }
            input { width: 70%; padding: 10px; }
            button { width: 25%; padding: 10px; }
        </style>
    </head>
    <body>
        <h1>RAG Chatbot</h1>
        <div id="chat-box"></div>
        <input type="text" id="message-input" placeholder="Type your message..." onkeypress="if(event.key === 'Enter') sendMessage()">
        <button onclick="sendMessage()">Send</button>

        <script>
            async function sendMessage() {
                const input = document.getElementById('message-input');
                const chatBox = document.getElementById('chat-box');
                const message = input.value;
                if (!message) return;

                chatBox.innerHTML += `<div class="user-msg"><b>You:</b> ${message}</div>`;
                input.value = '';
                chatBox.scrollTop = chatBox.scrollHeight;

                try {
                    const response = await fetch('/chat', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ message: message })
                    });
                    const data = await response.json();
                    
                    if (response.ok) {
                        chatBox.innerHTML += `<div class="bot-msg"><b>Bot:</b> ${data.response}</div>`;
                    } else {
                        chatBox.innerHTML += `<div class="bot-msg" style="color:red"><b>Error:</b> ${data.detail || 'Unknown error'}</div>`;
                    }
                } catch (error) {
                    chatBox.innerHTML += `<div class="bot-msg" style="color:red"><b>Error:</b> ${error.message}</div>`;
                }
                chatBox.scrollTop = chatBox.scrollHeight;
            }
        </script>
    </body>
    </html>
    """

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
