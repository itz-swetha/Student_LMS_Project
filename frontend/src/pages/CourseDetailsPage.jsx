import { useEffect, useMemo, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import api from "../api";
import LoadingState from "../components/LoadingState";

function CourseDetailsPage() {
  const { courseId } = useParams();
  const location = useLocation();
  const [courseData, setCourseData] = useState(location.state?.course || null);
  const [loading, setLoading] = useState(!location.state?.course);
  const [error, setError] = useState("");

  useEffect(() => {
    if (courseData) return;
    const fetchCourses = async () => {
      try {
        const { data } = await api.get(`/courses/${courseId}`);
        setCourseData(data || null);
      } catch (apiError) {
        setError(apiError?.response?.data?.message || "Failed to load course details");
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, [courseData, courseId]);

  const statusClass = useMemo(
    () =>
      courseData?.status === "Completed"
        ? "bg-emerald-100 text-emerald-700"
        : "bg-amber-100 text-amber-700",
    [courseData?.status]
  );

  if (loading) return <LoadingState text="Loading course details..." />;
  if (error) return <p className="text-rose-600">{error}</p>;
  if (!courseData) return <p className="text-slate-500">Course data not found.</p>;

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <h1 className="text-3xl font-bold text-slate-800">{courseData.course?.title}</h1>
      <p className="mt-1 text-slate-500">{courseData.course?.code}</p>
      <p className="mt-2 text-slate-600">{courseData.course?.description}</p>
      <p className="mt-2 text-sm text-slate-700">Instructor: {courseData.course?.instructorName}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-sm text-slate-500">Credits</p>
          <p className="text-xl font-semibold text-slate-800">{courseData.course?.credits}</p>
        </div>
        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-sm text-slate-500">Semester</p>
          <p className="text-xl font-semibold text-slate-800">{courseData.course?.semester}</p>
        </div>
        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-sm text-slate-500">Grade</p>
          <p className="text-xl font-semibold text-slate-800">{courseData.grade}</p>
        </div>
        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-sm text-slate-500">Progress</p>
          <p className="text-xl font-semibold text-slate-800">{courseData.progress || 0}%</p>
        </div>
        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-sm text-slate-500">Status</p>
          <p className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${statusClass}`}>
            {courseData.status}
          </p>
        </div>
      </div>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-slate-800">Modules & Lessons</h2>
        <div className="mt-3 space-y-3">
          {courseData.course?.modules?.length ? (
            courseData.course.modules.map((module, index) => (
              <article key={`${module.title}-${index}`} className="rounded-xl border border-slate-200 p-4">
                <p className="font-semibold text-slate-800">
                  Module {index + 1}: {module.title}
                </p>
                <ul className="mt-2 list-disc pl-5 text-slate-600">
                  {(module.lessons || []).map((lesson, lessonIndex) => (
                    <li key={`${lesson}-${lessonIndex}`}>{lesson}</li>
                  ))}
                </ul>
              </article>
            ))
          ) : (
            <p className="text-slate-500">No modules available for this course.</p>
          )}
        </div>
      </section>
    </div>
  );
}

export default CourseDetailsPage;
