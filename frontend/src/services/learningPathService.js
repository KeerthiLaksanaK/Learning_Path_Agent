import axios from "axios";

/**
 * Sends candidate profile to the backend and returns the AI-generated learning path.
 * @param {Object} candidateData - { resumeSkills, technicalScore, technicalWeaknesses, hrScore, hrWeaknesses }
 */
export const fetchLearningPath = async (candidateData) => {
  const response = await axios.post("/api/learning-path", candidateData);
  return response.data;
};
