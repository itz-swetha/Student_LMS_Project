const jwt = require("jsonwebtoken");

const signStudentToken = (studentId) =>
  jwt.sign({ studentId }, process.env.JWT_SECRET, { expiresIn: "7d" });

module.exports = { signStudentToken };
