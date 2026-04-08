const express = require("express");
const { getAnnouncements } = require("../controllers/announcements.controller");
const { protect } = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/", protect, getAnnouncements);

module.exports = router;
