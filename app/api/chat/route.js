// app/api/chat/route.js
import { getLLMResponse } from "@/lib/Llm";

export async function POST(req) {
  try {
    const { chatHistory } = await req.json();
    if (!chatHistory || chatHistory.length === 0) {
      return Response.json({ error: "Valid chat history required" }, { status: 400 });
    }

    const reply = await getLLMResponse(chatHistory);
    return Response.json({ reply }, { status: 200 });
  } catch (error) {
    console.error("API error:", error);
    return Response.json({ error: "Something went wrong" }, { status: 500 });
  }
}


