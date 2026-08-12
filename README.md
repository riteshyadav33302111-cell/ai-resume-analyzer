# AI Resume Analyzer

An AI-powered resume analysis web application that allows users to upload their resumes and receive detailed feedback using multiple AI analysis modes.

The application extracts text from uploaded PDF resumes and uses Google's Gemini API to analyze them based on different perspectives such as ATS compatibility, recruiter feedback, professional review, and more.

## 🚀 Live Demo

**Frontend:**  
https://ai-resume-analyzer-five-woad.vercel.app/

**Backend API:**  
https://ai-resume-analyzer-65j4.onrender.com/

---

## ✨ Features

- 📄 Upload PDF resumes
- 🔍 Extract text from PDF resumes
- 🤖 AI-powered resume analysis
- 💼 Professional resume review
- 🔥 Roast mode for direct and honest feedback
- 🤖 ATS compatibility analysis
- 🎯 Recruiter-focused analysis
- ✍️ Resume improvement/rewrite suggestions
- 📋 View previously uploaded resumes
- 📊 Resume scoring and structured feedback

---

## 🛠️ Tech Stack

### Frontend

- Next.js
- React
- JavaScript / TypeScript
- Tailwind CSS
- Fetch API

### Backend

- Node.js
- Express.js
- Multer
- PDF Parse
- MongoDB
- Mongoose

### AI

- Google Gemini API
- `@google/generative-ai`

### Deployment

- Vercel — Frontend
- Render — Backend
- MongoDB Atlas — Database

---

## 🏗️ Project Structure

```text
AI Resume Analyzer/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   │
│   │   ├── controllers/
│   │   │   ├── analyzeController.js
│   │   │   └── resumeController.js
│   │   │
│   │   ├── middleware/
│   │   │   ├── errorHandler.js
│   │   │   └── uploadMiddleware.js
│   │   │
│   │   ├── models/
│   │   │   └── Resume.js
│   │   │
│   │   ├── prompts/
│   │   │   ├── atsPrompt.js
│   │   │   ├── professionalPrompt.js
│   │   │   ├── recruiterPrompt.js
│   │   │   ├── rewritePrompt.js
│   │   │   └── roastPrompt.js
│   │   │
│   │   ├── routes/
│   │   │   ├── analyzeRoutes.js
│   │   │   └── resumeRoutes.js
│   │   │
│   │   └── services/
│   │       ├── geminiService.js
│   │       └── pdfService.js
│   │
│   ├── uploads/
│   ├── server.js
│   └── package.json
│
└── frontend/
    ├── app/
    │   ├── analysis/
    │   ├── history/
    │   ├── resume/
    │   ├── upload/
    │   ├── globals.css
    │   ├── layout.tsx
    │   └── page.tsx
    │
    ├── component/
    │   ├── Navbar.js
    │   └── Footer.js
    │
    ├── lib/
    │   └── api.js
    │
    └── package.json
