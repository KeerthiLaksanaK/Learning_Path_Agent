const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Builds the structured prompt for Gemini based on candidate data.
 */
function buildPrompt({ resumeSkills, technicalScore, technicalWeaknesses, hrScore, hrWeaknesses }) {
  return `You are an expert software engineering mentor and interview coach.

Analyze the candidate's resume skills, technical interview score, and HR interview score.

Candidate Profile:
- Resume Skills: ${resumeSkills.join(", ")}
- Technical Interview Score: ${technicalScore}/100
- Technical Weaknesses: ${technicalWeaknesses.join(", ")}
- HR Interview Score: ${hrScore}/100
- HR Weaknesses: ${hrWeaknesses.join(", ")}

Generate a personalized interview preparation roadmap.

Return ONLY valid JSON in this exact format:
{
  "strongSkills": [],
  "weakSkills": [],
  "skillsToImprove": [],
  "weeklyRoadmap": [
    {
      "week": "Week 1",
      "focus": "",
      "tasks": []
    },
    {
      "week": "Week 2",
      "focus": "",
      "tasks": []
    },
    {
      "week": "Week 3",
      "focus": "",
      "tasks": []
    },
    {
      "week": "Week 4",
      "focus": "",
      "tasks": []
    }
  ],
  "dailyGoals": [],
  "recommendedResources": [],
  "readinessScore": "",
  "summary": ""
}

Do not return markdown.
Do not return explanations.
Return only JSON.`;
}

/**
 * Calls Gemini API and returns parsed learning path JSON.
 */
async function generateLearningPath(candidateData) {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = buildPrompt(candidateData);
  const result = await model.generateContent(prompt);
  const text = result.response.text();

  // Strip any accidental markdown code fences Gemini may add
  const cleaned = text.replace(/```json|```/g, "").trim();

  return JSON.parse(cleaned);
}

module.exports = { generateLearningPath };
