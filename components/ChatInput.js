// export default function ChatInput({ value, onChange, onSend }) {
//   return (
//     <div className="flex mt-2">
//       <input
//         className="flex-1 p-2 border border-gray-300 rounded"
//         type="text"
//         value={value}
//         onChange={(e) => onChange(e.target.value)}
//         placeholder="Ask about IPR..."
//       />
//       <button
//         className="ml-2 bg-blue-500 text-white px-4 rounded"
//         onClick={onSend}
//       >
//         Send
//       </button>
//     </div>
//   );
// }
// components/ChatInput.js
"use client";
import { useState } from "react";

export default function ChatInput({ onSend }) {
  const [input, setInput] = useState("");

  const handleSubmit = () => {
    if (!input.trim()) return;
    onSend(input);
    setInput("");
  };

  return (
    <div className="flex gap-2 mt-2 relative">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type your question..."
        className="flex-1 border text-gray-400 border-gray-600 rounded-lg px-3 py-1 outline-none focus:ring-2 focus:ring-blue-500"
      />
    <button onClick={handleSubmit} className="relative mt-1 inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-cyan-500 to-blue-500 group-hover:from-cyan-500 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-cyan-200 dark:focus:ring-cyan-800">
<span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
Send
</span>
</button>
    </div>
  );
}
