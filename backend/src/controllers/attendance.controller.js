const Attendance = require("../models/attendance.model");

const getAttendance = async (req, res) => {
  try {
    const studentId = req.user._id;
    const records = await Attendance.find({ student: studentId })
      .populate("course", "code title")
      .sort({ createdAt: -1 });

    const mapped = records.map((item) => {
      const percentage = item.totalClasses
        ? Math.round((item.attendedClasses / item.totalClasses) * 100)
        : 0;

      return {
        _id: item._id,
        course: item.course,
        totalClasses: item.totalClasses,
        attendedClasses: item.attendedClasses,
        percentage,
      };
    });

    res.json(mapped);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAttendance };
