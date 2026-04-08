const express = require("express");
const {
  getProfile,
  updateProfile,
  getCourses,
  getGrades,
  getDashboard,
} = require("../controllers/studentPortal.controller");
const { protect } = require("../middleware/auth.middleware");

const router = express.Router();

router.use(protect);
router.get("/profile", getProfile);
router.put("/profile", updateProfile);
router.get("/courses", getCourses);
router.get("/grades", getGrades);
router.get("/dashboard", getDashboard);

module.exports = router;
