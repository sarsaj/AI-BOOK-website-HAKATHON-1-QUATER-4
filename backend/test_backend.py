import requests
import json

try:
    response = requests.post(
        "http://127.0.0.1:8000/chat",
        json={"message": "Hello, is the RAG system working?"},
        timeout=60
    )
    print("Status:", response.status_code)
    print("Response:", json.dumps(response.json(), indent=2))
except Exception as e:
    print("Error:", e)
