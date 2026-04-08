// import ChatBubble from "./ChatBubble";

// export default function ChatWindow({ messages }) {
//   return (
//     <div className="flex flex-col h-[70vh] overflow-y-auto p-4 border border-gray-300 rounded">
//       {messages.map((msg, idx) => (
//         <ChatBubble key={idx} message={msg.text} isUser={msg.isUser} />
//       ))}
//     </div>
//   );
// }
// components/ChatWindow.js
"use client";
import { useEffect, useRef } from "react";
import ChatBubble from "./ChatBubble";
import LoadingBubble from "./LoadingBubble";

export default function ChatWindow({ messages, isLoading }) {
  
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);



  return (
    <div className="flex flex-col h-[60vh] border border-gray-600 overflow-y-auto p-4  rounded-xl no-scrollbar">
      {messages.length === 0 ? (
        <p className="text-gray-400 text-center mt-10">
          Ask me something about IPR laws 👩‍⚖️
        </p>
      ) : (
        <>
          {messages.map((msg, i) => (
            <ChatBubble key={i} role={msg.role} content={msg.parts?.[0]?.text || msg.content} />
          ))}
          {isLoading && <LoadingBubble />}
          <div ref={messagesEndRef} />
        </>
      )}
    </div>
  );
}
