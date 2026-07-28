const express = require("express");
const router = express.Router();
const { generateLearningPath } = require("../services/LearningPathAgent");
const LearningPath = require("../models/LearningPath");

/**
 * POST /api/learning-path
 * Accepts candidate profile and returns AI-generated learning roadmap.
 */
router.post("/", async (req, res) => {
  const { resumeSkills, technicalScore, technicalWeaknesses, hrScore, hrWeaknesses } = req.body;

  // Basic input validation
  if (
    !resumeSkills?.length ||
    technicalScore === undefined ||
    !technicalWeaknesses?.length ||
    hrScore === undefined ||
    !hrWeaknesses?.length
  ) {
    return res.status(400).json({ error: "Missing required fields in request body." });
  }

  try {
    const candidateData = { resumeSkills, technicalScore, technicalWeaknesses, hrScore, hrWeaknesses };

    // Call Gemini via the agent service
    const result = await generateLearningPath(candidateData);

    // Persist input + result to MongoDB
    await LearningPath.create({ input: candidateData, result });

    return res.status(200).json(result);
  } catch (err) {
    console.error("LearningPath Agent Error:", err.message);
    return res.status(500).json({ error: "Failed to generate learning path. Please try again." });
  }
});

module.exports = router;
