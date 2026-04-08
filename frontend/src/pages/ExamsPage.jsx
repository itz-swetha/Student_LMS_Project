import { useEffect, useState } from "react";
import api from "../api";
import EmptyState from "../components/EmptyState";
import LoadingState from "../components/LoadingState";

function ExamsPage() {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchExams = async () => {
      try {
        const { data } = await api.get("/exams");
        setExams(data);
      } catch (apiError) {
        setError(apiError?.response?.data?.message || "Failed to load exams");
      } finally {
        setLoading(false);
      }
    };
    fetchExams();
  }, []);

  if (loading) return <LoadingState text="Loading exam schedule..." />;
  if (error) return <p className="text-rose-600">{error}</p>;
  if (!exams.length) return <EmptyState text="No upcoming exams found." />;

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-800">Exam Schedule</h1>
      <p className="mt-1 text-slate-500">Upcoming examinations.</p>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {exams.map((item) => (
          <article
            key={item._id}
            className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:shadow-md"
          >
            <h2 className="text-lg font-semibold text-slate-800">{item.subject}</h2>
            <p className="mt-1 text-slate-500">{item.course?.code}</p>
            <div className="mt-3 space-y-1 text-sm text-slate-600">
              <p>Date: {new Date(item.date).toLocaleDateString()}</p>
              <p>Time: {item.time}</p>
              <p>Venue: {item.venue}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default ExamsPage;
