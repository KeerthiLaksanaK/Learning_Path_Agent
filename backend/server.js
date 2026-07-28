require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const learningPathRoute = require("./routes/learningPath");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/learning-path", learningPathRoute);

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
