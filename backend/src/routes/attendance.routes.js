const express = require("express");
const { getAttendance } = require("../controllers/attendance.controller");
const { protect } = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/", protect, getAttendance);

module.exports = router;
