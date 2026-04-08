const express = require("express");
const { getGrades } = require("../controllers/grades.controller");
const { protect } = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/", protect, getGrades);

module.exports = router;
