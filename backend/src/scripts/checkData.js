const mongoose = require('mongoose');
const Student = require('../models/student.model');
const Course = require('../models/course.model');
const Enrollment = require('../models/enrollment.model');
const Assignment = require('../models/assignment.model');
const Attendance = require('../models/attendance.model');
const Grade = require('../models/grade.model');
const Announcement = require('../models/announcement.model');
const Exam = require('../models/exam.model');

(async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/student_lms');
    const student = await Student.findOne({ email: 'student@example.com' });
    console.log('student', !!student, student?._id?.toString());
    console.log('courses', await Course.countDocuments());
    console.log('enrollments', await Enrollment.countDocuments({ student: student?._id }));
    console.log('assignments', await Assignment.countDocuments());
    console.log('attendance', await Attendance.countDocuments({ student: student?._id }));
    console.log('grades', await Grade.countDocuments({ student: student?._id }));
    console.log('announcements', await Announcement.countDocuments());
    console.log('exams', await Exam.countDocuments({ student: student?._id }));
    const enr = await Enrollment.findOne({ student: student?._id }).populate('course');
    console.log('sample enrollment course', enr?.course?.code, enr?.course?.title);
    await mongoose.disconnect();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
