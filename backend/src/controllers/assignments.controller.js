const Assignment = require("../models/assignment.model");
const Enrollment = require("../models/enrollment.model");

const getAssignments = async (req, res) => {
  try {
    const studentId = req.user._id;
    const enrollments = await Enrollment.find({ student: studentId }).select("course");
    const courseIds = enrollments.map((item) => item.course);

    const assignments = await Assignment.find({ course: { $in: courseIds } })
      .populate("course", "code title")
      .sort({ dueDate: 1 });

    const mapped = assignments.map((item) => {
      const submitted = item.submissions.some(
        (submission) => submission.student.toString() === studentId.toString()
      );

      return {
        _id: item._id,
        title: item.title,
        description: item.description,
        dueDate: item.dueDate,
        course: item.course,
        submissionStatus: submitted ? "Submitted" : "Pending",
      };
    });

    res.json(mapped);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const submitAssignment = async (req, res) => {
  try {
    const studentId = req.user._id;
    const { assignmentId, content = "" } = req.body;
    if (!assignmentId) return res.status(400).json({ message: "assignmentId is required" });

    const assignment = await Assignment.findById(assignmentId);
    if (!assignment) return res.status(404).json({ message: "Assignment not found" });

    const alreadySubmitted = assignment.submissions.some(
      (item) => item.student.toString() === studentId.toString()
    );

    if (alreadySubmitted) {
      return res.status(400).json({ message: "Assignment already submitted" });
    }

    assignment.submissions.push({ student: studentId, content });
    await assignment.save();
    return res.json({ message: "Assignment submitted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAssignments, submitAssignment };
