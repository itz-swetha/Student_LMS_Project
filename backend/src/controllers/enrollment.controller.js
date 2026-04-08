const Enrollment = require("../models/enrollment.model");
const Student = require("../models/student.model");
const Course = require("../models/course.model");

const enrollStudent = async (req, res) => {
  try {
    const { student, course } = req.body;
    const studentExists = await Student.exists({ _id: student });
    const courseExists = await Course.exists({ _id: course });

    if (!studentExists || !courseExists) {
      return res.status(400).json({ message: "Invalid student or course ID" });
    }

    const enrollment = await Enrollment.create({ student, course });
    const populated = await enrollment.populate(["student", "course"]);
    res.status(201).json(populated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getEnrollments = async (_req, res) => {
  const enrollments = await Enrollment.find()
    .populate("student")
    .populate("course")
    .sort({ createdAt: -1 });
  res.json(enrollments);
};

const updateGrade = async (req, res) => {
  try {
    const enrollment = await Enrollment.findByIdAndUpdate(
      req.params.id,
      { grade: req.body.grade },
      { new: true, runValidators: true }
    )
      .populate("student")
      .populate("course");

    if (!enrollment) return res.status(404).json({ message: "Enrollment not found" });
    res.json(enrollment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteEnrollment = async (req, res) => {
  const enrollment = await Enrollment.findByIdAndDelete(req.params.id);
  if (!enrollment) return res.status(404).json({ message: "Enrollment not found" });
  res.json({ message: "Enrollment deleted successfully" });
};

module.exports = { enrollStudent, getEnrollments, updateGrade, deleteEnrollment };
