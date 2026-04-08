<<<<<<< HEAD
<<<<<<< HEAD
# Student LMS (Student Portal)

Modern student-only LMS web application with JWT auth, protected routes, and a clean Tailwind UI.

## Tech Stack

- Frontend: React (Vite), Tailwind CSS, React Router, React Icons
- Backend: Node.js, Express, JWT, bcryptjs
- Database: MongoDB + Mongoose

## Student Features

- Login with email + password (no signup UI)
- Protected pages:
  - Dashboard
  - My Courses
  - Assignments
  - Attendance
  - Grades
  - Exams
  - Announcements
  - Course Details
  - Profile (with update)
- Responsive sidebar navigation
- Loading states and no-data states

## Setup

1. Install all dependencies:
   - `npm install`
   - `npm install --prefix backend`
   - `npm install --prefix frontend`
2. Configure environment:
   - Copy `backend/.env.example` to `backend/.env`
   - Set `MONGODB_URI` and `JWT_SECRET`
3. Seed demo student/course data:
   - `npm run seed --prefix backend`

Demo login after seed:
- Email: `student@example.com`
- Password: `password123`

## Run

- Full stack: `npm run dev`
- Backend only: `npm run backend`
- Frontend only: `npm run frontend`

## Backend APIs

- `POST /api/auth/login`
- `GET /api/announcements`
- `GET /api/courses`
- `GET /api/courses/:courseId`
- `GET /api/assignments`
- `POST /api/assignments/submit`
- `GET /api/attendance`
- `GET /api/grades`
- `GET /api/exams`
- `GET /api/student/profile`
- `PUT /api/student/profile`
- `GET /api/student/courses`
- `GET /api/student/grades`
- `GET /api/student/dashboard`

All `/api/student/*` routes require `Authorization: Bearer <token>`.
=======
# Student LMS – MongoDB Schema Validation Experiments

## Overview
This project demonstrates the use of **MongoDB schema validation** in a **Student Learning Management System (LMS)**.  
It includes multiple experiments to understand how collections are created, validated, and modified.

---

##  Tech Stack
- MongoDB  
- MongoDB Shell (mongosh)  
- JSON Schema Validation  

---

## Database Used
`lmsDB`

---

## Key Learnings
- How to create and drop collections  
- Implement schema validation in MongoDB  

### Concepts Used
- `required`  
- `bsonType`  
- `pattern`  
- `enum`  
- `min/max`  

- Modify existing collections using `collMod`  
- Verify schema using `getCollectionInfos()`  

---

##  Future Improvements
- Integrate with MERN LMS project  
- Add APIs for course & student management  
- Implement authentication system  
- Add frontend dashboard  
>>>>>>> 9fac3c29d0714f69fc4f97196326e1a05bbe0192
=======
# Student_LMS_Project
>>>>>>> 4424de8ba1c516edfae965eeeb930c33e4d1bc50
