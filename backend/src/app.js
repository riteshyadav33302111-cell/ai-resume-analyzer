const express = require("express");
const cors = require("cors");
const errorHandler = require("./middleware/errorHandler");
const resumeRoutes = require("./routes/resumeRoutes");
const analyzeRoutes = require("./routes/analyzeRoutes");
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Health check
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "AI Resume Reviewer API is running"
    });
});

// Resume routes
app.use("/api/resume", resumeRoutes);
//routes for each type of analysis
app.use("/api/analyze", analyzeRoutes);
//this is for any type of error if we have
app.use(errorHandler);
module.exports = app;