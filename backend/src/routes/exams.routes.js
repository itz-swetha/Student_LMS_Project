const express = require("express");
const { getExams } = require("../controllers/exams.controller");
const { protect } = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/", protect, getExams);

module.exports = router;
