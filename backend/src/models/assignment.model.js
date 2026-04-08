const mongoose = require("mongoose");

const assignmentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    dueDate: { type: Date, required: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
    submissions: [
      {
        student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
        submittedAt: { type: Date, default: Date.now },
        content: { type: String, trim: true, default: "" },
      },
    ],
  },
  { timestamps: true }
);

assignmentSchema.index({ course: 1, dueDate: 1 });

module.exports = mongoose.model("Assignment", assignmentSchema);
