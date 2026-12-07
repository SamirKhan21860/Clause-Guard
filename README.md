# ClauseGuard — AI Freelance Contract Reviewer & Redline Generator

ClauseGuard is a full-stack MERN + AI web application that helps independent contractors, remote engineers, and agencies detect predatory contract clauses before signing.

## Live Demo
- **Web App:** [Your Vercel URL]
- **API Health:** [Your Render URL]/api/health

## Core Features
- **PDF & Raw Text Parsing:** Extracts text cleanly from uploaded contract PDFs (`pdf-parse`) or pasted agreements.
- **Structured AI Risk Audit:** Uses Google Gemini (`gemini-3.5-flash-lite`) with strict JSON schema output to score risk (`1–100`) and flag IP traps, Net-90 payment delays, unlimited revisions, and missing kill fees.
- **Split-Screen Redline Viewer:** Compares the original document side-by-side with severity-graded counter-clauses.
- **1-Click Negotiation Email:** Generates a polite, firm counter-proposal email ready to send to clients.
- **JWT Cookie Auth & Credit System:** Secure `httpOnly` cookie sessions with per-user scan tracking.

## Tech Stack
- **Frontend:** React, Vite, Tailwind CSS, Axios, Lucide Icons
- **Backend:** Node.js, Express, Multer, `pdf-parse`, JWT, `bcryptjs`
- **Database & AI:** MongoDB Atlas (Mongoose), `@google/genai`
