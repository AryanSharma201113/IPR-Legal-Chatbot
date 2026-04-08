// export default function ChatBubble({ message, isUser }) {
//   return (
//     <div className={`p-3 m-2 rounded-lg max-w-xs ${isUser ? 'bg-blue-500 text-white self-end' : 'bg-gray-200 self-start'}`}>
//       {message}
//     </div>
//   );
// }

// components/ChatBubble.js
export default function ChatBubble({ role, content }) {
  const isUser = role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-2`}>
      <div
        className={`px-3 py-2 rounded-2xl max-w-xs break-words ${
          isUser ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-900"
        }`}
      >
        {content}
      </div>
    </div>
  );
}

