const express = require("express");
const {
  enrollStudent,
  getEnrollments,
  updateGrade,
  deleteEnrollment,
} = require("../controllers/enrollment.controller");

const router = express.Router();

router.route("/").get(getEnrollments).post(enrollStudent);
router.route("/:id/grade").put(updateGrade);
router.route("/:id").delete(deleteEnrollment);

module.exports = router;
