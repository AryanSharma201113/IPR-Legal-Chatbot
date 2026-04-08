"use client";
import React from "react";
export default function LoadingBubble() {
  return (
    <div className="flex justify-start mb-2">
      <div className="px-4 py-3 rounded-2xl bg-gray-200">
        <div className="flex space-x-2">
          <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
          <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
          <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
        </div>
      </div>
    </div>
  );
}