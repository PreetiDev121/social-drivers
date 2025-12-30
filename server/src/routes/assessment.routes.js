const express = require("express");
const router = express.Router();
const {
  createAssessment,
  getAssessmentByUser
} = require("../controllers/assessment.controller");

// CREATE or UPDATE
router.post("/", createAssessment);

// GET previous report by userId
router.get("/:userId", getAssessmentByUser);

module.exports = router;
