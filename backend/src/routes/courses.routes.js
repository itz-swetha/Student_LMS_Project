const express = require("express");
const { getCourses, getCourseDetails } = require("../controllers/courses.controller");
const { protect } = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/", protect, getCourses);
router.get("/:courseId", protect, getCourseDetails);

module.exports = router;
