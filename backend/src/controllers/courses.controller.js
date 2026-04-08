const Enrollment = require("../models/enrollment.model");

const completedGrades = new Set(["O", "A+", "A", "B+", "B", "C"]);

const getCourses = async (req, res) => {
  try {
    const studentId = req.user._id;
    const enrollments = await Enrollment.find({ student: studentId }).populate("course");
    const courses = enrollments.map((item) => ({
      enrollmentId: item._id,
      courseId: item.course?._id,
      progress: item.progress || 0,
      status: completedGrades.has(item.grade) ? "Completed" : "Ongoing",
      grade: item.grade,
      course: item.course,
    }));
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getCourseDetails = async (req, res) => {
  try {
    const studentId = req.user._id;
    const enrollment = await Enrollment.findOne({
      student: studentId,
      course: req.params.courseId,
    }).populate("course");

    if (!enrollment) {
      return res.status(404).json({ message: "Course not found for this student" });
    }

    return res.json({
      enrollmentId: enrollment._id,
      courseId: enrollment.course?._id,
      progress: enrollment.progress || 0,
      status: completedGrades.has(enrollment.grade) ? "Completed" : "Ongoing",
      grade: enrollment.grade,
      course: enrollment.course,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getCourses, getCourseDetails };
