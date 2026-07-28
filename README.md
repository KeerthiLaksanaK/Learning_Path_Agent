# 🎯 AI-Powered Interview Preparation Platform

Built for the **Agentverse Hackathon** — a MERN stack platform that uses Google Gemini AI to generate personalized interview preparation roadmaps.

## 🤖 Features

- **AI Learning Path Agent** — Generates a personalized 4-week roadmap based on resume skills, technical score, and HR score
- Identifies strong skills, weak skills, and skills to improve
- Daily practice goals and recommended resources
- Overall interview readiness score
- Results persisted to MongoDB

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 |
| Backend | Node.js + Express |
| Database | MongoDB + Mongoose |
| AI | Google Gemini API (`gemini-1.5-flash`) |

## 📁 Project Structure

```
Agent/
├── backend/
│   ├── models/
│   │   └── LearningPath.js       # Mongoose schema
│   ├── routes/
│   │   └── learningPath.js       # POST /api/learning-path
│   ├── services/
│   │   └── LearningPathAgent.js  # Gemini prompt + response parser
│   ├── server.js
│   └── .env                      # (not committed)
└── frontend/
    ├── public/
    │   └── index.html
    └── src/
        ├── components/
        │   └── LearningPath.jsx  # Main UI component
        ├── services/
        │   └── learningPathService.js  # Axios API call
        ├── styles/
        │   └── LearningPath.css
        └── index.js
```

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB running locally
- Google Gemini API Key → [Get one here](https://aistudio.google.com/app/apikey)

### Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` folder:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/interview_prep
GEMINI_API_KEY=your_gemini_api_key_here
```

```bash
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

App runs at **http://localhost:3000**

## 📡 API

### `POST /api/learning-path`

**Request Body:**
```json
{
  "resumeSkills": ["Java", "React", "Node.js", "MongoDB"],
  "technicalScore": 72,
  "technicalWeaknesses": ["Operating Systems", "DBMS", "Dynamic Programming"],
  "hrScore": 80,
  "hrWeaknesses": ["Confidence", "Behavioral Examples"]
}
```

**Response:**
```json
{
  "strongSkills": [],
  "weakSkills": [],
  "skillsToImprove": [],
  "weeklyRoadmap": [{ "week": "Week 1", "focus": "", "tasks": [] }],
  "dailyGoals": [],
  "recommendedResources": [],
  "readinessScore": "74%",
  "summary": ""
}
```

## 🏆 Hackathon

Built for **Agentverse Hackathon** — demonstrating AI agent-driven personalized learning.
