const express = require("express");
const {
  createCourse,
  getCourses,
  updateCourse,
  deleteCourse,
} = require("../controllers/course.controller");

const auth = require("../middleware/auth"); // ✅ ADD THIS

const router = express.Router();

// ✅ PROTECT ROUTE
router.route("/")
  .get(auth, getCourses)     // 👈 FIX HERE
  .post(createCourse);

router.route("/:id")
  .put(updateCourse)
  .delete(deleteCourse);

module.exports = router;