const mongoose = require("mongoose");

const DriverScoreSchema = new mongoose.Schema({
  driverKey: String,
  driverName: String,
  score: Number,
  level: String
});

const AssessmentSchema = new mongoose.Schema(
  {
    userId: {
      type: String, // WordPress user ID later
      required: false
    },

    responses: [DriverScoreSchema],

    totalScore: Number,
    averageScore: Number,
    maturityLevel: String,

    metadata: {
      userAgent: String,
      ipAddress: String
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Assessment", AssessmentSchema);
