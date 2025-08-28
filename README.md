Newtbot 🚀 - Live Deployment(https://newtbot-4t84r12d4-alphanewtons-projects.vercel.app/)

An AI-powered Intercom clone built with Next.js 14, Clerk, NeonDB, StepZen GraphQL, Apollo Client, TailwindCSS, ShadCN, DaisyUI, and OpenAI.
This project demonstrates a full-stack SaaS-style architecture with authentication, role-based dashboards, real-time chat, and customizable AI-powered chatbots.

✨ Features

🔑 Authentication & Authorization — powered by Clerk, with role separation (Admin vs Guest).

🤖 Custom Chatbots — admins can create, edit, and delete bots with unique names & personalities.

💬 Persistent Chat Sessions — guests can interact with bots; all sessions and messages are stored in NeonDB.

📊 Admin Dashboard — view/manage chatbots, sessions, and chatbot characteristics.

🎨 Modern UI — built with ShadCN, DaisyUI, and TailwindCSS.

🧩 GraphQL Backend — StepZen introspects the Postgres schema and generates a flexible GraphQL API.

⚡ Optimized Frontend — Next.js 14 server & client components, Apollo Client caching.

🔮 AI Responses — OpenAI’s completions API powers dynamic chatbot conversations.

🏗️ Tech Stack

Frontend: Next.js 14, TypeScript, Apollo Client, TailwindCSS, ShadCN, DaisyUI

Backend: StepZen (GraphQL over Postgres), NeonDB (PostgreSQL)

Auth: Clerk

AI: Gemini 2.5 Flash

Deployment: Vercel (frontend), StepZen (GraphQL backend)

🗄️ Database Schema

Chatbot → can have many Chat Sessions.

Chat Session → belongs to one Guest, can have many Messages.

Message → stores conversation history between Guest ↔ Chatbot.

🚀 Getting Started

1. Clone Repo
   git clone [https://github.com/your-username/intercom-clone.git](https://github.com/alphanewton/newtbot)
   cd intercom-clone

2. Install Dependencies
   npm install

3. Setup Environment Variables

Create .env.local:

NEXT_PUBLIC_CLERK_FRONTEND_API=your_clerk_key
CLERK_API_KEY=your_clerk_api_key
DATABASE_URL=your_neon_db_url
STEPZEN_API_KEY=your_stepzen_api_key
OPENAI_API_KEY=your_openai_api_key

4. Seed Database
   psql $DATABASE_URL -f db/seed.sql

5. Run StepZen
   stepzen import postgresql
   stepzen start

6. Run Dev Server
   npm run dev
