const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const resumeRoutes = require("./routes/resumeRoutes");
const aiRoutes = require("./routes/aiRoutes");
const versionRoutes = require("./routes/versionRoutes");

const app = express();

// 1. MUST BE FIRST: CORS configuration
app.use(cors({
  origin: "http://localhost:5173", 
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"], // Added this for your Token
  credentials: true
}));

// 2. MUST BE SECOND: Body Parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 3. MUST BE THIRD: Your API Routes
app.use("/api/auth", authRoutes);
app.use("/api/resume", resumeRoutes); // Moved this down!
app.use("/api/ai", aiRoutes);
app.use("/api/versions", versionRoutes);

module.exports = app;