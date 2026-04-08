const Grade = require("../models/grade.model");

const getGrades = async (req, res) => {
  try {
    const studentId = req.user._id;
    const grades = await Grade.find({ student: studentId })
      .populate("course", "code title semester")
      .sort({ "course.semester": -1, createdAt: -1 });

    res.json(grades);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getGrades };
