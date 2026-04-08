import { useEffect, useState } from "react";
import { FaBook, FaBullhorn, FaCheckCircle, FaClock, FaClipboardCheck } from "react-icons/fa";
import api from "../api";
import EmptyState from "../components/EmptyState";
import LoadingState from "../components/LoadingState";

function StatCard({ title, value, icon, color }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:shadow-md">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <span className={`rounded-lg p-2 ${color}`}>{icon}</span>
      </div>
      <p className="mt-4 text-3xl font-bold text-slate-800">{value}</p>
    </div>
  );
}

function DashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data: dashboard } = await api.get("/student/dashboard");
        setData(dashboard);
      } catch (apiError) {
        setError(apiError?.response?.data?.message || "Failed to fetch dashboard");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <LoadingState text="Loading dashboard..." />;
  if (error) return <p className="text-rose-600">{error}</p>;

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-800">Welcome, {data?.studentName}</h1>
      <p className="mt-1 text-slate-500">Here is your current learning progress overview.</p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          title="Total Enrolled Courses"
          value={data?.totalCourses || 0}
          icon={<FaBook className="text-blue-700" />}
          color="bg-blue-100"
        />
        <StatCard
          title="Completed Courses"
          value={data?.completedCourses || 0}
          icon={<FaCheckCircle className="text-emerald-700" />}
          color="bg-emerald-100"
        />
        <StatCard
          title="Pending Assignments/Grades"
          value={data?.pendingAssignmentsOrGrades || 0}
          icon={<FaClock className="text-amber-700" />}
          color="bg-amber-100"
        />
        <StatCard
          title="Attendance %"
          value={`${data?.attendancePercentage || 0}%`}
          icon={<FaClipboardCheck className="text-violet-700" />}
          color="bg-violet-100"
        />
      </div>

      <section className="mt-8 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <div className="mb-4 flex items-center gap-2">
          <FaBullhorn className="text-blue-600" />
          <h2 className="text-xl font-semibold text-slate-800">Latest Announcements</h2>
        </div>
        {data?.latestAnnouncements?.length ? (
          <div className="space-y-3">
            {data.latestAnnouncements.map((item) => (
              <article key={item._id} className="rounded-xl border border-slate-200 p-4">
                <p className="font-semibold text-slate-800">{item.title}</p>
                <p className="mt-1 text-slate-600">{item.description}</p>
                <p className="mt-2 text-sm text-slate-400">
                  {new Date(item.date).toLocaleDateString()}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <EmptyState text="No announcements available." />
        )}
      </section>
    </div>
  );
}

export default DashboardPage;
