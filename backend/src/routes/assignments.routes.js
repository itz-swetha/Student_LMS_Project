const express = require("express");
const { getAssignments, submitAssignment } = require("../controllers/assignments.controller");
const { protect } = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/", protect, getAssignments);
router.post("/submit", protect, submitAssignment);

module.exports = router;
