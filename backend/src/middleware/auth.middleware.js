const jwt = require("jsonwebtoken");
const Student = require("../models/student.model");

const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;

    if (!token) {
      return res.status(401).json({ message: "Unauthorized: token missing" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const student = await Student.findById(decoded.studentId).select("-password");

    if (!student) {
      return res.status(401).json({ message: "Unauthorized: invalid token" });
    }

    // ✅ THIS IS THE KEY FIX
    req.user = student;
    req.student = student;

    next();
  } catch (error) {
    return res.status(401).json({ message: "Unauthorized: invalid or expired token" });
  }
};

module.exports = { protect };
