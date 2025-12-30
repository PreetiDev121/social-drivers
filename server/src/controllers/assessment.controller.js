const Assessment = require("../models/Assessment");

exports.createAssessment = async (req, res) => {
  try {
    const { userId, ...assessmentData } = req.body;

    if (!userId) {
      return res.status(400).json({ message: "userId is required" });
    }

    const assessment = await Assessment.findOneAndUpdate(
      { userId },                 // find by userId
      { $set: assessmentData },   // update fields
      {
        new: true,                // return updated document
        upsert: true,             // create if not exists
        runValidators: true
      }
    );

    res.status(200).json(assessment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAssessmentByUser = async (req, res) => {
  try {
    const assessment = await Assessment.findOne({
      userId: req.params.userId
    });

    if (!assessment) {
      return res.status(404).json(null); // 👈 important
    }

    res.json(assessment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAssessmentById = async (req, res) => {
  try {
    const assessment = await Assessment.findById(req.params.id);
    res.json(assessment);
  } catch (error) {
    res.status(404).json({ message: "Assessment not found" });
  }
};
