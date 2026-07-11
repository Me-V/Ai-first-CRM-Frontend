"use client";

import { useEffect, useRef, useState } from "react";
import api from "@/services/api";

interface Message {
  sender: "user" | "ai";
  text: string;
}

export default function ChatAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "ai",
      text:
        "👋 Hello! I'm your AI CRM Assistant.\n\nI can help you:\n• Log interactions\n• Edit interactions\n• Retrieve history\n• Summarize meetings\n• Suggest follow-ups",
    },
  ]);

  const [input, setInput] = useState("");

  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
        behavior: "smooth",
    });
}, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = input;

    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text: userMessage,
      },
    ]);

    setInput("");

    try {
      setLoading(true);

      const response = await api.post("/agent/chat", {
        message: userMessage,
      });

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: response.data.response,
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "❌ Failed to contact AI Assistant.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 h-[80vh] flex flex-col sticky top-8">

      <h2 className="text-2xl font-bold mb-6">
        AI CRM Assistant
      </h2>

      <div className="flex-1 overflow-y-auto border rounded-xl p-4 bg-gray-50 space-y-4 min-h-0">

        {messages.map((message, index) => (
          <div
            key={index}
            className={`max-w-[80%] rounded-xl p-3 whitespace-pre-line ${
              message.sender === "user"
                ? "ml-auto bg-blue-600 text-white"
                : "bg-white border"
            }`}
          >
            {message.text}
          </div>
        ))}

        {loading && (
          <div className="bg-white border rounded-xl p-3 w-fit">
            Thinking...
          </div>
        )}

        <div ref={bottomRef}></div>
      </div>

      <div className="mt-5 flex gap-3">

        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage();
            }
          }}
          placeholder="Ask something..."
          className="flex-1 border rounded-xl p-3"
        />

        <button
          onClick={sendMessage}
          className="bg-blue-600 hover:bg-blue-700 text-white px-7 rounded-xl"
        >
          Send
        </button>
      </div>
    </div>
  );
}