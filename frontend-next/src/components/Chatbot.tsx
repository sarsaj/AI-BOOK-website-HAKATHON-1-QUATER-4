"use client";

import React, { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Loader2, Bot, User } from "lucide-react";
import clsx from "clsx";

interface Message {
    text: string;
    sender: "user" | "bot";
}

export default function Chatbot() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isOpen]);

    const sendMessage = async () => {
        if (!input.trim()) return;

        const userMsg = input;
        setMessages((prev) => [...prev, { text: userMsg, sender: "user" }]);
        setInput("");
        setIsLoading(true);

        try {
            const response = await fetch("http://localhost:8000/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: userMsg }),
            });

            const data = await response.json();

            if (response.ok) {
                setMessages((prev) => [
                    ...prev,
                    { text: data.response, sender: "bot" },
                ]);
            } else {
                setMessages((prev) => [
                    ...prev,
                    { text: `Error: ${data.detail}`, sender: "bot" },
                ]);
            }
        } catch (error) {
            setMessages((prev) => [
                ...prev,
                { text: "Error connecting to server.", sender: "bot" },
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
            {/* Chat Window */}
            {isOpen && (
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-80 sm:w-96 mb-4 flex flex-col overflow-hidden border border-gray-100 dark:border-gray-700 pointer-events-auto transition-all duration-200 ease-in-out transform origin-bottom-right">
                    {/* Header */}
                    <div className="bg-indigo-600 p-4 flex justify-between items-center text-white">
                        <div className="flex items-center gap-2">
                            <Bot size={20} />
                            <h3 className="font-semibold">AI Assistant</h3>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="text-white/80 hover:text-white transition-colors"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Messages */}
                    <div
                        className="flex-1 h-96 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-900"
                        ref={scrollRef}
                    >
                        {messages.length === 0 && (
                            <div className="flex flex-col items-center justify-center h-full text-center text-gray-500 dark:text-gray-400 opacity-80">
                                <Bot size={48} className="mb-2 text-indigo-300" />
                                <p className="text-sm">Ask me anything about AI!</p>
                            </div>
                        )}
                        {messages.map((msg, i) => (
                            <div
                                key={i}
                                className={clsx(
                                    "flex items-start gap-2.5 max-w-[85%]",
                                    msg.sender === "user" ? "ml-auto flex-row-reverse" : ""
                                )}
                            >
                                <div
                                    className={clsx(
                                        "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-white shadow-sm",
                                        msg.sender === "user" ? "bg-indigo-500" : "bg-emerald-500"
                                    )}
                                >
                                    {msg.sender === "user" ? <User size={14} /> : <Bot size={14} />}
                                </div>
                                <div
                                    className={clsx(
                                        "p-3 rounded-2xl text-sm shadow-sm",
                                        msg.sender === "user"
                                            ? "bg-indigo-600 text-white rounded-tr-none"
                                            : "bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-100 dark:border-gray-700 rounded-tl-none"
                                    )}
                                >
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex items-start gap-2.5">
                                <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0 text-white shadow-sm">
                                    <Bot size={14} />
                                </div>
                                <div className="bg-white dark:bg-gray-800 p-3 rounded-2xl rounded-tl-none border border-gray-100 dark:border-gray-700 shadow-sm">
                                    <Loader2 className="animate-spin h-5 w-5 text-gray-500" />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Input Area */}
                    <div className="p-4 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700">
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                                placeholder="Type your message..."
                                disabled={isLoading}
                                className="flex-1 px-4 py-2 bg-gray-100 dark:bg-gray-700 border-transparent focus:bg-white dark:focus:bg-gray-600 rounded-full text-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-gray-900 dark:text-white"
                            />
                            <button
                                onClick={sendMessage}
                                disabled={isLoading}
                                className="p-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
                            >
                                <Send size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Toggle Button */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="pointer-events-auto bg-indigo-600 hover:bg-indigo-700 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 flex items-center gap-2"
                >
                    <MessageCircle size={24} />
                    <span className="font-semibold hidden sm:inline">Ask AI</span>
                </button>
            )}
        </div>
    );
}
