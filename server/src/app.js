const express = require("express");
const cors = require("cors");

const assessmentRoutes = require("./routes/assessment.routes");

const app = express();

// ✅ Allow React frontend
app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
  })
);

app.use(express.json());

// ✅ Register routes AFTER middleware
app.use("/api/assessments", assessmentRoutes);

module.exports = app;
