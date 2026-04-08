const Student = require("../models/student.model");
const { signStudentToken } = require("../utils/jwt");

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const student = await Student.findOne({ email: email.toLowerCase() }).select("+password");
    if (!student) return res.status(401).json({ message: "Invalid credentials" });

    const isValid = await student.comparePassword(password);
    if (!isValid) return res.status(401).json({ message: "Invalid credentials" });

    const token = signStudentToken(student._id);
    return res.json({
      token,
      student: {
        id: student._id,
        name: student.name,
        email: student.email,
        rollNumber: student.rollNumber,
        department: student.department,
        semester: student.semester,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = { login };
