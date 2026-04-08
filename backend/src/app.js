const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

// Ensure the Course model schema is registered before any populate calls.
require("./models/course.model");

const authRoutes = require("./routes/auth.routes");
const studentPortalRoutes = require("./routes/studentPortal.routes");
const announcementsRoutes = require("./routes/announcements.routes");
const coursesRoutes = require("./routes/courses.routes");
const assignmentsRoutes = require("./routes/assignments.routes");
const attendanceRoutes = require("./routes/attendance.routes");
const gradesRoutes = require("./routes/grades.routes");
const examsRoutes = require("./routes/exams.routes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/api/health", (_req, res) => {
  res.json({ message: "LMS API running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/student", studentPortalRoutes);
app.use("/api/announcements", announcementsRoutes);
app.use("/api/courses", coursesRoutes);
app.use("/api/assignments", assignmentsRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/grades", gradesRoutes);
app.use("/api/exams", examsRoutes);

app.use((error, _req, res, _next) => {
  res.status(500).json({ message: error.message || "Internal server error" });
});

module.exports = app;
