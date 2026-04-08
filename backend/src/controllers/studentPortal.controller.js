const Enrollment = require("../models/enrollment.model");
const Student = require("../models/student.model");
const Assignment = require("../models/assignment.model");
const Attendance = require("../models/attendance.model");
const Announcement = require("../models/announcement.model");
const Grade = require("../models/grade.model");

const completedGrades = new Set(["O", "A+", "A", "B+", "B", "C"]);

const getProfile = async (req, res) => {
  return res.json(req.user);
};

const updateProfile = async (req, res) => {
  try {
    const studentId = req.user._id;
    const allowed = ["name", "department", "semester"];
    const payload = {};
    allowed.forEach((key) => {
      if (req.body[key] !== undefined) payload[key] = req.body[key];
    });

    const updated = await Student.findByIdAndUpdate(studentId, payload, {
      new: true,
      runValidators: true,
    }).select("-password");

    return res.json(updated);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

const getCourses = async (req, res) => {
  try {
    const studentId = req.user._id;
    const enrollments = await Enrollment.find({ student: studentId }).populate("course");
    const courses = enrollments.map((item) => ({
      enrollmentId: item._id,
      courseId: item.course?._id,
      grade: item.grade,
      progress: item.progress || 0,
      status: completedGrades.has(item.grade) ? "Completed" : "Ongoing",
      course: item.course,
    }));
    return res.json(courses);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getGrades = async (req, res) => {
  try {
    const studentId = req.user._id;
    const grades = await Grade.find({ student: studentId }).populate("course");
    return res.json(grades);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getDashboard = async (req, res) => {
  try {
    const studentId = req.user._id;
    const [enrollments, attendanceRecords, announcements, assignmentList] = await Promise.all([
      Enrollment.find({ student: studentId }).select("grade course"),
      Attendance.find({ student: studentId }).select("attendedClasses totalClasses"),
      Announcement.find().sort({ date: -1 }).limit(5).select("title description date"),
      Assignment.find().select("course submissions"),
    ]);

    const totalCourses = enrollments.length;
    const completedCourses = enrollments.filter((item) => completedGrades.has(item.grade)).length;
    const enrolledCourseIds = new Set(enrollments.map((item) => item.course.toString()));
    const pendingAssignmentsOrGrades = assignmentList.filter((assignment) => {
      if (!enrolledCourseIds.has(assignment.course.toString())) return false;
      return !assignment.submissions.some(
        (submission) => submission.student.toString() === studentId.toString()
      );
    }).length;

    const totalClasses = attendanceRecords.reduce((sum, item) => sum + item.totalClasses, 0);
    const attendedClasses = attendanceRecords.reduce((sum, item) => sum + item.attendedClasses, 0);
    const attendancePercentage = totalClasses ? Math.round((attendedClasses / totalClasses) * 100) : 0;

    return res.json({
      totalCourses,
      completedCourses,
      pendingAssignmentsOrGrades,
      attendancePercentage,
      latestAnnouncements: announcements,
      studentName: req.user.name,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = { getProfile, updateProfile, getCourses, getGrades, getDashboard };
