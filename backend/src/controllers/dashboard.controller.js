const Student = require("../models/student.model");
const Course = require("../models/course.model");
const Enrollment = require("../models/enrollment.model");

const getDashboardStats = async (_req, res) => {
  const [students, courses, enrollments, graded] = await Promise.all([
    Student.countDocuments(),
    Course.countDocuments(),
    Enrollment.countDocuments(),
    Enrollment.countDocuments({ grade: { $ne: "NA" } }),
  ]);

  res.json({
    students,
    courses,
    enrollments,
    graded,
    pendingGrades: enrollments - graded,
  });
};

module.exports = { getDashboardStats };
