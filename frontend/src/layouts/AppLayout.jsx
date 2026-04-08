import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  FaBook,
  FaBullhorn,
  FaCalendarAlt,
  FaChartBar,
  FaClipboardList,
  FaSignOutAlt,
  FaUser,
} from "react-icons/fa";
import { MdAssignmentTurnedIn, MdOutlineGrade } from "react-icons/md";
import useAuth from "../hooks/useAuth";

function navClass({ isActive }) {
  return `flex items-center gap-3 rounded-xl px-4 py-3 transition ${
    isActive ? "bg-blue-600 text-white shadow-md" : "text-slate-700 hover:bg-slate-100"
  }`;
}

function AppLayout() {
  const { student, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto grid min-h-screen max-w-7xl grid-cols-1 md:grid-cols-[260px_1fr]">
        <aside className="border-r border-slate-200 bg-white p-5">
          <div className="mb-6 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-4 text-white">
            <p className="text-xs uppercase tracking-wider text-blue-100">Student LMS</p>
            <h2 className="mt-1 text-lg font-semibold">{student?.name || "Student"}</h2>
          </div>

          <nav className="space-y-2">
            <NavLink to="/dashboard" className={navClass}>
              <FaChartBar /> Dashboard
            </NavLink>
            <NavLink to="/courses" className={navClass}>
              <FaBook /> My Courses
            </NavLink>
            <NavLink to="/assignments" className={navClass}>
              <MdAssignmentTurnedIn /> Assignments
            </NavLink>
            <NavLink to="/attendance" className={navClass}>
              <FaClipboardList /> Attendance
            </NavLink>
            <NavLink to="/grades" className={navClass}>
              <MdOutlineGrade /> Grades
            </NavLink>
            <NavLink to="/exams" className={navClass}>
              <FaCalendarAlt /> Exams
            </NavLink>
            <NavLink to="/announcements" className={navClass}>
              <FaBullhorn /> Announcements
            </NavLink>
            <NavLink to="/profile" className={navClass}>
              <FaUser /> Profile
            </NavLink>
          </nav>

          <button
            type="button"
            onClick={handleLogout}
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-3 text-white transition hover:bg-rose-700"
          >
            <FaSignOutAlt /> Logout
          </button>
        </aside>

        <main className="p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AppLayout;
