const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true, trim: true },
    title: { type: String, required: true, trim: true },
    instructorName: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    credits: { type: Number, required: true, min: 1, max: 10 },
    semester: { type: Number, required: true, min: 1, max: 12 },
    modules: [
      {
        title: { type: String, required: true, trim: true },
        lessons: [{ type: String, trim: true }],
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Course", courseSchema);
