"use client";

// import { useState } from "react";
// import ChatWindow from "@/components/ChatWindow";
// import ChatInput from "@/components/ChatInput";

// export default function Home() {
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");

//   const sendMessage = async () => {
//     if (!input) return;

//     // Add user message
//     setMessages(prev => [...prev, { text: input, isUser: true }]);

//     // Call API
//     const res = await fetch("/api/chat", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ message: input })
//     });
//     const data = await res.json();

//     // Add bot response
//     setMessages(prev => [...prev, { text: data.reply, isUser: false }]);
//     setInput("");
//   };

//   return (
//     <div className="max-w-2xl mx-auto p-4 flex flex-col h-screen">
//       <h1 className="text-2xl font-bold mb-4">IPR Legal Chatbot</h1>
//       <ChatWindow messages={messages} />
//       <ChatInput value={input} onChange={setInput} onSend={sendMessage} />
//     </div>
//   );
// }
// app/page.js
import Link from "next/link";

export default function HomePage() {
 return (
  <>
    
  <main className="flex flex-col text-white items-center justify-start p-24">
    <h1 className="text-4xl font-bold">Welcome to the IPR Legal Chatbot</h1>
    <p className="mt-4 text-lg">Ask me anything about Indian IPR laws!</p>
    <Link href="/chatai" className="mt-8 inline-block bg-blue-500 text-white py-2 px-4 rounded">
      Start Chatting with the Bot
    </Link>
  </main>
  </>
 );
}
