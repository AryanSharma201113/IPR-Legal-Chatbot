# 🧑‍⚖️ IPR Legal Chatbot

A **web-based conversational assistant** that provides information and guidance on **Intellectual Property Rights (IPR)** using **Large Language Models (LLMs)**.  
Built with **Next.js**, **Tailwind CSS**, and the **Gemini Flash 2.5 API**, this chatbot allows users to ask legal questions in natural language and receive intelligent, contextual responses.

---

## 🚀 Features

- 💬 **Conversational Chat UI** – Interactive chat window built with React components.  
- ⚙️ **LLM Integration** – Uses Gemini 1.5 model for generating intelligent responses.  
- 🔒 **Environment-secured API keys** – Keeps your API credentials private via `.env.local`.  
- 🎨 **Responsive Design** – Built using Tailwind CSS for modern, mobile-friendly UI.  
- 🧠 **Extensible Architecture** – Easy to replace or switch models (e.g., OpenAI, Claude, etc.).

---

## 🏗️ Project Structure

ipr-legal-chatbot/
├── app/
│   ├── page.js              # Home page (Chat UI)
│   ├── about/
    |    └── page.js         # About section of the page
│   ├── chatai/
    |    └── page.js         # Chat Ui page where you can interact with the Bot
│   └── api/
│       └── chat/route.js    # API route to handle chat requests
├── components/
│   ├── ChatWindow.js        # Displays conversation
│   ├── ChatInput.js         # Input box for user
│   ├── ChatBubble.js        # Message styling for user & AI
│   └── Navbar.js            # Navbar for exploring different pages   

├── lib/
│   └── llm.js               # LLM (Gemini/OpenAI) integration logic
├── styles/
│   └── globals.css          # Global styles / Tailwind setup
├── .env.local               # Environment variables (API key)
├── package.json
└── next.config.js


⚙️ Setup & Installation

## 1️⃣ Clone the Repository
git clone https://github.com/AryanSharma201113/IPR-Legal-Chatbot.git
cd IPR-Legal-Chatbot

## 2️⃣ Install Dependencies

npm install

## Set up environment Variable

GEMINI_API_KEY=your_api_key_here

## 4️⃣ Run the Development Server

        npm run dev

## 🧩 API Integration (Gemini Flash 2.5)

The **chatbot communicates with the Gemini API** through the **lib/llm.js** file.
It sends user messages in JSON format to: 
`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=YOUR_API_KEY`

## 🧠 Example Query

User:

What are the requirements to file a patent in India?

Bot:

To file a patent in India, the invention must be novel, non-obvious, and industrially applicable. You can file a provisional or complete application with the Indian Patent Office, typically including a specification and claims.

## 🧱 Future Improvements

• Add user authentication

• Store chat history using a database (MongoDB / Firebase)

• Implement role-based legal assistants (Patent, Trademark, Copyright)

•Integrate speech-to-text for accessibility

## 🧑‍💻 Author

Aryan Sharma
💼 Full Stack Developer
🌐 [Portfolio Coming Soon]

## 👥 Contact
- **Email**: aryansharma201113@gmail.com