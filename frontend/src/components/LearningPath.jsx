import React, { useState } from "react";
import { fetchLearningPath } from "../services/learningPathService";
import "../styles/LearningPath.css";

// ── Default form state ──────────────────────────────────────────────────────
const DEFAULT_FORM = {
  resumeSkills: "Java, React, Node.js, MongoDB",
  technicalScore: 72,
  technicalWeaknesses: "Operating Systems, DBMS, Dynamic Programming",
  hrScore: 80,
  hrWeaknesses: "Confidence, Behavioral Examples",
};

// ── Helper: parse comma-separated string to array ───────────────────────────
const toArray = (str) => str.split(",").map((s) => s.trim()).filter(Boolean);

// ── Sub-components ──────────────────────────────────────────────────────────

function ReadinessBanner({ score, summary }) {
  return (
    <div className="lp-readiness">
      <div>
        <div className="lp-readiness-score">{score}</div>
        <div className="lp-readiness-label">Readiness Score</div>
      </div>
      <div className="lp-readiness-summary">{summary}</div>
    </div>
  );
}

function SkillsSection({ strongSkills, weakSkills, skillsToImprove }) {
  return (
    <>
      <div className="lp-section-title">Skills Overview</div>
      <div className="lp-skills-grid">
        <div className="lp-skill-card strong">
          <h4>✅ Strong Skills</h4>
          <div className="lp-tag-list">
            {strongSkills.map((s) => <span key={s} className="lp-tag strong">{s}</span>)}
          </div>
        </div>
        <div className="lp-skill-card weak">
          <h4>⚠️ Weak Skills</h4>
          <div className="lp-tag-list">
            {weakSkills.map((s) => <span key={s} className="lp-tag weak">{s}</span>)}
          </div>
        </div>
        <div className="lp-skill-card improve">
          <h4>🚀 Skills to Improve</h4>
          <div className="lp-tag-list">
            {skillsToImprove.map((s) => <span key={s} className="lp-tag improve">{s}</span>)}
          </div>
        </div>
      </div>
    </>
  );
}

function WeeklyRoadmap({ weeklyRoadmap }) {
  return (
    <>
      <div className="lp-section-title">4-Week Roadmap</div>
      <div className="lp-roadmap-grid">
        {weeklyRoadmap.map(({ week, focus, tasks }) => (
          <div key={week} className="lp-week-card">
            <span className="lp-week-badge">{week}</span>
            <div className="lp-week-focus">{focus}</div>
            <ul className="lp-week-tasks">
              {tasks.map((task, i) => <li key={i}>{task}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}

function ListSection({ title, items }) {
  return (
    <>
      <div className="lp-section-title">{title}</div>
      <div className="lp-list-card">
        <ul>
          {items.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      </div>
    </>
  );
}

// ── Input Form ───────────────────────────────────────────────────────────────

function InputForm({ onSubmit, loading }) {
  const [form, setForm] = useState(DEFAULT_FORM);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      resumeSkills: toArray(form.resumeSkills),
      technicalScore: Number(form.technicalScore),
      technicalWeaknesses: toArray(form.technicalWeaknesses),
      hrScore: Number(form.hrScore),
      hrWeaknesses: toArray(form.hrWeaknesses),
    });
  };

  return (
    <div className="lp-form-card">
      <form onSubmit={handleSubmit}>
        <div className="lp-form-grid">

          <div className="lp-form-group full-width">
            <label>Resume Skills</label>
            <input
              name="resumeSkills"
              value={form.resumeSkills}
              onChange={handleChange}
              placeholder="Java, React, Node.js, MongoDB"
              required
            />
            <span className="lp-form-hint">Comma-separated list of your skills</span>
          </div>

          <div className="lp-form-group">
            <label>Technical Score (0–100)</label>
            <input
              type="number" min="0" max="100"
              name="technicalScore"
              value={form.technicalScore}
              onChange={handleChange}
              required
            />
          </div>

          <div className="lp-form-group">
            <label>HR Score (0–100)</label>
            <input
              type="number" min="0" max="100"
              name="hrScore"
              value={form.hrScore}
              onChange={handleChange}
              required
            />
          </div>

          <div className="lp-form-group">
            <label>Technical Weaknesses</label>
            <input
              name="technicalWeaknesses"
              value={form.technicalWeaknesses}
              onChange={handleChange}
              placeholder="OS, DBMS, Dynamic Programming"
              required
            />
            <span className="lp-form-hint">Comma-separated</span>
          </div>

          <div className="lp-form-group">
            <label>HR Weaknesses</label>
            <input
              name="hrWeaknesses"
              value={form.hrWeaknesses}
              onChange={handleChange}
              placeholder="Confidence, Behavioral Examples"
              required
            />
            <span className="lp-form-hint">Comma-separated</span>
          </div>

        </div>
        <button type="submit" className="lp-submit-btn" disabled={loading}>
          {loading ? "Generating Roadmap…" : "✨ Generate My Learning Path"}
        </button>
      </form>
    </div>
  );
}

// ── Main Component ───────────────────────────────────────────────────────────

export default function LearningPath() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async (candidateData) => {
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const data = await fetchLearningPath(candidateData);
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lp-container">
      <h1 className="lp-title">🎯 AI Learning Path Agent</h1>
      <p className="lp-subtitle">
        Enter your profile below to get a personalized 4-week interview preparation roadmap.
      </p>

      {/* Input Form */}
      <InputForm onSubmit={handleGenerate} loading={loading} />

      {/* Loading State */}
      {loading && (
        <div className="lp-loading">⏳ Analyzing your profile and generating roadmap…</div>
      )}

      {/* Error State */}
      {error && <div className="lp-error">❌ {error}</div>}

      {/* Results */}
      {result && (
        <>
          <ReadinessBanner score={result.readinessScore} summary={result.summary} />

          <SkillsSection
            strongSkills={result.strongSkills}
            weakSkills={result.weakSkills}
            skillsToImprove={result.skillsToImprove}
          />

          <WeeklyRoadmap weeklyRoadmap={result.weeklyRoadmap} />

          <ListSection title="📅 Daily Practice Goals" items={result.dailyGoals} />

          <ListSection title="📚 Recommended Resources" items={result.recommendedResources} />
        </>
      )}
    </div>
  );
}
