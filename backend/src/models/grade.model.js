const mongoose = require("mongoose");

const gradeSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
    assignmentMarks: { type: Number, required: true, min: 0, max: 100 },
    examMarks: { type: Number, required: true, min: 0, max: 100 },
    totalGrade: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

gradeSchema.index({ student: 1, course: 1 }, { unique: true });

module.exports = mongoose.model("Grade", gradeSchema);
