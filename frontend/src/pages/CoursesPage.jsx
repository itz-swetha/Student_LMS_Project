import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import EmptyState from "../components/EmptyState";
import LoadingState from "../components/LoadingState";

function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const { data } = await api.get("/student/courses");
        setCourses(data);
      } catch (apiError) {
        setError(apiError?.response?.data?.message || "Failed to load courses");
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  if (loading) return <LoadingState text="Loading your courses..." />;
  if (error) return <p className="text-rose-600">{error}</p>;
  if (!courses.length) return <EmptyState text="No enrolled courses found." />;

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-800">My Courses</h1>
      <p className="mt-1 text-slate-500">Courses you are currently enrolled in.</p>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {courses.map((item) => (
          <article
            key={item.enrollmentId}
            className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <h2 className="text-xl font-semibold text-slate-800">{item.course?.title}</h2>
            <p className="mt-1 text-slate-500">{item.course?.code}</p>
            <p className="mt-2 text-sm text-slate-600">{item.course?.description}</p>
            <p className="mt-2 text-sm text-slate-700">Instructor: {item.course?.instructorName}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-sm text-slate-600">
              <span className="rounded-full bg-slate-100 px-3 py-1">Credits: {item.course?.credits}</span>
              <span className="rounded-full bg-slate-100 px-3 py-1">Semester: {item.course?.semester}</span>
              <span className="rounded-full bg-blue-100 px-3 py-1 text-blue-700">{item.status}</span>
            </div>
            <div className="mt-4">
              <div className="mb-1 flex justify-between text-xs text-slate-500">
                <span>Progress</span>
                <span>{item.progress || 0}%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-200">
                <div
                  className="h-2 rounded-full bg-blue-600"
                  style={{ width: `${item.progress || 0}%` }}
                />
              </div>
            </div>
            <Link
              className="mt-5 inline-block rounded-xl bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
              to={`/courses/${item.courseId}`}
              state={{ course: item }}
            >
              View Details
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}

export default CoursesPage;
