const mongoose = require("mongoose");

const LearningPathSchema = new mongoose.Schema(
  {
    // Raw input from the candidate
    input: {
      resumeSkills: [String],
      technicalScore: Number,
      technicalWeaknesses: [String],
      hrScore: Number,
      hrWeaknesses: [String],
    },
    // AI-generated output stored as flexible object
    result: mongoose.Schema.Types.Mixed,
  },
  { timestamps: true }
);

module.exports = mongoose.model("LearningPath", LearningPathSchema);
