import React, { useState, useRef, useEffect } from 'react';
import clsx from 'clsx';
import styles from './Chatbot.module.css';

interface Message {
    text: string;
    sender: 'user' | 'bot';
}

export default function Chatbot() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const sendMessage = async () => {
        if (!input.trim()) return;

        const userMsg = input;
        setMessages((prev) => [...prev, { text: userMsg, sender: 'user' }]);
        setInput('');
        setIsLoading(true);

        try {
            const response = await fetch('http://localhost:8000/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: userMsg }),
            });

            const data = await response.json();

            if (response.ok) {
                setMessages((prev) => [...prev, { text: data.response, sender: 'bot' }]);
            } else {
                setMessages((prev) => [...prev, { text: `Error: ${data.detail}`, sender: 'bot' }]);
            }
        } catch (error) {
            setMessages((prev) => [...prev, { text: "Error connecting to server.", sender: 'bot' }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className={styles.chatbotContainer}>
            {!isOpen && (
                <button className={styles.chatButton} onClick={() => setIsOpen(true)}>
                    💬 Chat with AI
                </button>
            )}

            {isOpen && (
                <div className={styles.chatWindow}>
                    <div className={styles.header}>
                        <h3>AI Assistant</h3>
                        <button onClick={() => setIsOpen(false)}>✖</button>
                    </div>
                    <div className={styles.messages} ref={scrollRef}>
                        {messages.map((msg, i) => (
                            <div key={i} className={clsx(styles.message, msg.sender === 'user' ? styles.user : styles.bot)}>
                                {msg.text}
                            </div>
                        ))}
                        {isLoading && <div className={styles.loading}>Thinking...</div>}
                    </div>
                    <div className={styles.inputArea}>
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                            placeholder="Ask anything..."
                            disabled={isLoading}
                        />
                        <button onClick={sendMessage} disabled={isLoading}>Send</button>
                    </div>
                </div>
            )}
        </div>
    );
}
