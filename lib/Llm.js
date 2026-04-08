// lib/llm.js
export async function getLLMResponse(chatHistory) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
     if (!apiKey) throw new Error("GEMINI_API_KEY missing");

    const url =
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const payload = {
      contents: chatHistory,
      systemInstruction: {
        parts: [{
          text: "You are an AI legal assistant specializing in Indian IPR laws. Answer concisely and factually. Maintain full context from the conversation history."
        }]
      },
      tools: [{ "google_search": {} }],
    };

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (data.error) {
      console.error("Gemini API error:", data.error);
      return data.error?.message || "Error from Gemini API";
    }

    return data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response from Gemini";
  } catch (err) {
    console.error("Error in getLLMResponse:", err);
    return "Internal error contacting Gemini AI.";
  }
}
