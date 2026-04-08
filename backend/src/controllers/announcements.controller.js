const Announcement = require("../models/announcement.model");
const Enrollment = require("../models/enrollment.model");

const getAnnouncements = async (req, res) => {
  try {
    const studentId = req.user._id;
    const enrollments = await Enrollment.find({ student: studentId }).select("course");
    const courseIds = enrollments.map((item) => item.course);

    const announcements = await Announcement.find({
      $or: [{ course: null }, { course: { $in: courseIds } }],
    })
      .populate("course", "code title")
      .sort({ date: -1 });

    res.json(announcements);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAnnouncements };
