"use client";
import { useState } from "react";
import ChatWindow from "@/components/ChatWindow";
import ChatInput from "@/components/ChatInput";

const ChatAi = () => {
  const [messages, setMessages] = useState([{ 
      role: 'model', 
      parts: [{ text: "Hello! I am your AI legal assistant. How can I help you with Indian IPR laws today?" }] 
    }]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async (message) => {
    try {
       if (isLoading || !message.trim()) return;
      setIsLoading(true);

      // Add user message
      const newUserMessage = { 
        role: 'user', 
        parts: [{ text: message }] 
      };
       const updatedHistory = [...messages, newUserMessage];
      setMessages(updatedHistory);

      // Fetch response from API
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chatHistory: updatedHistory}),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to get response');
      }

      // Add bot response
      const modelResponse = { 
        role: 'model', 
        parts: [{ text: data.reply }] 
      };
      setMessages(prev => [...prev, modelResponse]);

    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { 
        role: 'model', 
        parts: [{ text: "Sorry, I encountered an error. Please try again." }]
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-6 text-gray-200">
        🧠 IPR Legal Chatbot
      </h1>
      <ChatWindow messages={messages} isLoading={isLoading} />
      <ChatInput onSend={handleSend} />
    </main>
  );
}

export default ChatAi;
