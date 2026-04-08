require("dotenv").config();
const connectDB = require("../config/db");
const Student = require("../models/student.model");
const Course = require("../models/course.model");
const Enrollment = require("../models/enrollment.model");
const Announcement = require("../models/announcement.model");
const Assignment = require("../models/assignment.model");
const Attendance = require("../models/attendance.model");
const Grade = require("../models/grade.model");
const Exam = require("../models/exam.model");

const run = async () => {
  await connectDB();

  let student = await Student.findOne({ email: "student@example.com" });
  if (!student) {
    student = await Student.create({
      name: "Demo Student",
      email: "student@example.com",
      password: "password123",
      rollNumber: "LMS001",
      department: "Computer Science",
      semester: 4,
    });
  }

  const courseData = [
    {
      code: "CS201",
      title: "Data Structures",
      instructorName: "Dr. Priya Raman",
      description: "Arrays, linked lists, stacks, queues, trees, graphs.",
      credits: 4,
      semester: 2,
      modules: [
        { title: "Linear Structures", lessons: ["Arrays", "Linked Lists", "Stacks"] },
        { title: "Non-Linear", lessons: ["Trees", "Graphs", "Hashing"] },
      ],
    },
    {
      code: "CS202",
      title: "Object Oriented Programming",
      instructorName: "Mr. Arjun Dev",
      description: "Classes, inheritance, polymorphism, encapsulation.",
      credits: 3,
      semester: 2,
      modules: [
        { title: "OOP Basics", lessons: ["Classes", "Objects", "Inheritance"] },
        { title: "Advanced Concepts", lessons: ["Polymorphism", "Abstraction"] },
      ],
    },
    {
      code: "CS301",
      title: "Operating Systems",
      instructorName: "Ms. Kavya Sen",
      description: "Process management, memory, file systems.",
      credits: 4,
      semester: 3,
      modules: [
        { title: "Processes", lessons: ["Scheduling", "Synchronization"] },
        { title: "Memory", lessons: ["Virtual Memory", "Paging"] },
      ],
    },
    {
      code: "CS302",
      title: "Computer Networks",
      instructorName: "Dr. Rajesh Kumar",
      description: "Network layers, protocols, TCP/IP.",
      credits: 3,
      semester: 3,
      modules: [
        { title: "Network Fundamentals", lessons: ["OSI Model", "TCP/IP"] },
        { title: "Applications", lessons: ["HTTP", "DNS", "Security"] },
      ],
    },
    {
      code: "CS401",
      title: "Database Management Systems",
      instructorName: "Dr. Priya Raman",
      description: "Relational models, normalization, indexing, transactions.",
      credits: 4,
      semester: 4,
      modules: [
        { title: "Foundations", lessons: ["ER Modeling", "Relational Algebra"] },
        { title: "Advanced SQL", lessons: ["Joins", "Indexes", "Query Optimization"] },
      ],
    },
    {
      code: "CS402",
      title: "Web Technologies",
      instructorName: "Mr. Arjun Dev",
      description: "Frontend and backend web architecture with REST APIs.",
      credits: 3,
      semester: 4,
      modules: [
        { title: "Frontend Core", lessons: ["HTML/CSS", "JavaScript", "React Basics"] },
        { title: "Backend APIs", lessons: ["Node.js", "Express", "Authentication"] },
      ],
    },
  ];

  const createdCourses = [];
  for (const item of courseData) {
    let course = await Course.findOne({ code: item.code });
    if (!course) course = await Course.create(item);
    else {
      course.set(item);
      await course.save();
    }
    createdCourses.push(course);
  }

  const progressMap = [100, 100, 100, 100, 85, 52];
  const gradeMap = ["A", "B+", "A", "B", "NA", "NA"];
  for (const [index, course] of createdCourses.entries()) {
    const exists = await Enrollment.findOne({ student: student._id, course: course._id });
    if (!exists) {
      await Enrollment.create({
        student: student._id,
        course: course._id,
        progress: progressMap[index] || 0,
        grade: gradeMap[index] || "NA",
      });
    } else {
      exists.progress = progressMap[index] || exists.progress;
      exists.grade = gradeMap[index] || exists.grade;
      await exists.save();
    }
  }

  await Announcement.deleteMany({});
  await Announcement.insertMany([
    {
      title: "Mid-Sem DBMS Quiz Announced",
      description: "DBMS quiz scheduled for next Monday. Review joins and indexing.",
      date: new Date(),
      course: createdCourses[4]._id,
    },
    {
      title: "Hackathon Registration Open",
      description: "Department-level coding hackathon registrations close this Friday.",
      date: new Date(Date.now() - 86400000),
      course: null,
    },
  ]);

  await Assignment.deleteMany({});
  await Assignment.insertMany([
    {
      title: "DBMS Assignment 3",
      description: "Design schema and write optimized SQL queries.",
      dueDate: new Date(Date.now() + 5 * 86400000),
      course: createdCourses[4]._id,
      submissions: [{ student: student._id, content: "Submitted ER model and SQL scripts." }],
    },
    {
      title: "React Mini Project",
      description: "Build a component-based dashboard with API integration.",
      dueDate: new Date(Date.now() + 7 * 86400000),
      course: createdCourses[5]._id,
      submissions: [],
    },
    {
      title: "Web Tech Lab Exercise",
      description: "Implement REST API with authentication.",
      dueDate: new Date(Date.now() + 3 * 86400000),
      course: createdCourses[5]._id,
      submissions: [],
    },
  ]);

  await Attendance.deleteMany({ student: student._id });
  await Attendance.insertMany([
    { student: student._id, course: createdCourses[0]._id, totalClasses: 40, attendedClasses: 40 },
    { student: student._id, course: createdCourses[1]._id, totalClasses: 32, attendedClasses: 32 },
    { student: student._id, course: createdCourses[2]._id, totalClasses: 40, attendedClasses: 38 },
    { student: student._id, course: createdCourses[3]._id, totalClasses: 32, attendedClasses: 30 },
    { student: student._id, course: createdCourses[4]._id, totalClasses: 40, attendedClasses: 34 },
    { student: student._id, course: createdCourses[5]._id, totalClasses: 32, attendedClasses: 26 },
  ]);

  await Grade.deleteMany({ student: student._id });
  await Grade.insertMany([
    {
      student: student._id,
      course: createdCourses[0]._id,
      assignmentMarks: 92,
      examMarks: 88,
      totalGrade: "A",
    },
    {
      student: student._id,
      course: createdCourses[1]._id,
      assignmentMarks: 85,
      examMarks: 82,
      totalGrade: "B+",
    },
    {
      student: student._id,
      course: createdCourses[2]._id,
      assignmentMarks: 88,
      examMarks: 86,
      totalGrade: "A",
    },
    {
      student: student._id,
      course: createdCourses[3]._id,
      assignmentMarks: 78,
      examMarks: 75,
      totalGrade: "B",
    },
    {
      student: student._id,
      course: createdCourses[4]._id,
      assignmentMarks: 88,
      examMarks: 84,
      totalGrade: "A",
    },
    {
      student: student._id,
      course: createdCourses[5]._id,
      assignmentMarks: 78,
      examMarks: 72,
      totalGrade: "B+",
    },
  ]);

  await Exam.deleteMany({ student: student._id });
  await Exam.insertMany([
    {
      student: student._id,
      course: createdCourses[4]._id,
      subject: "DBMS Final Exam",
      date: new Date(Date.now() + 14 * 86400000),
      time: "10:00 AM - 1:00 PM",
      venue: "Hall A-204",
    },
    {
      student: student._id,
      course: createdCourses[5]._id,
      subject: "Web Technologies Lab Exam",
      date: new Date(Date.now() + 18 * 86400000),
      time: "2:00 PM - 4:00 PM",
      venue: "Lab Block 2",
    },
  ]);

  // eslint-disable-next-line no-console
  console.log("Seed completed with LMS demo data. Login: student@example.com / password123");
  process.exit(0);
};

run().catch((error) => {
  // eslint-disable-next-line no-console
  console.error(error);
  process.exit(1);
});
