const Exam = require("../models/exam.model");

const getExams = async (req, res) => {
  try {
    const studentId = req.user._id;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const exams = await Exam.find({
      student: studentId,
      date: { $gte: today },
    })
      .populate("course", "code title")
      .sort({ date: 1 });

    res.json(exams);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getExams };
