const mongoose = require("mongoose");

const examSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
    subject: { type: String, required: true, trim: true },
    date: { type: Date, required: true },
    time: { type: String, required: true, trim: true },
    venue: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

examSchema.index({ student: 1, date: 1 });

module.exports = mongoose.model("Exam", examSchema);
