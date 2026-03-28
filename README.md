<<<<<<< HEAD
# VoxPrep AI — AI Interview Preparation Platform

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Copy environment file and add your OpenAI API key
cp .env.local.example .env.local

# 3. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Architecture

```
src/
├── app/                 # Next.js 14 App Router pages
│   ├── page.tsx         # Landing page
│   ├── login/           # Auth
│   ├── signup/
│   ├── dashboard/       # User dashboard
│   ├── setup/           # Interview configuration
│   ├── interview/       # Live interview session
│   ├── analytics/       # Performance analytics
│   ├── about/
│   ├── pricing/
│   └── api/             # Backend API routes
│       ├── interview/   # AI interviewer brain
│       ├── resume/      # Resume parsing + question gen
│       ├── feedback/    # Performance analysis
│       └── speech/      # STT/TTS integration
├── components/          # Reusable UI components
├── lib/                 # Utilities, AI engine, types
└── styles/              # Global styles
```

## Backend API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/interview/start` | POST | Start AI interview session |
| `/api/interview/next-question` | POST | Get next adaptive question |
| `/api/interview/evaluate` | POST | Evaluate user answer |
| `/api/resume/parse` | POST | Parse uploaded resume |
| `/api/resume/generate-questions` | POST | Generate questions from resume |
| `/api/feedback/analyze` | POST | Full interview feedback analysis |
| `/api/speech/transcribe` | POST | Speech-to-text |
| `/api/speech/synthesize` | POST | Text-to-speech |

## Tech Stack

- **Frontend**: Next.js 14, React, TailwindCSS, Framer Motion, Recharts
- **Backend**: Next.js API Routes, OpenAI GPT-4
- **AI Engine**: Adaptive questioning, resume analysis, behavioral scoring
=======
# Voxprep-ai
Starup based ai tech
>>>>>>> 8bf29279a91ac470b5286532541fb224bd75833a
