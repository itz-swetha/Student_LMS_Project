const mongoose = require("mongoose");

const announcementSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    date: { type: Date, required: true, default: Date.now },
    course: { type: mongoose.Schema.Types.ObjectId, ref: "Course", default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Announcement", announcementSchema);
