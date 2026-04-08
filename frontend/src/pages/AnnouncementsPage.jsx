import { useEffect, useState } from "react";
import api from "../api";
import EmptyState from "../components/EmptyState";
import LoadingState from "../components/LoadingState";

function AnnouncementsPage() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        const { data } = await api.get("/announcements");
        setAnnouncements(data);
      } catch (apiError) {
        setError(apiError?.response?.data?.message || "Failed to load announcements");
      } finally {
        setLoading(false);
      }
    };
    fetchAnnouncements();
  }, []);

  if (loading) return <LoadingState text="Loading announcements..." />;
  if (error) return <p className="text-rose-600">{error}</p>;
  if (!announcements.length) return <EmptyState text="No announcements available." />;

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-800">Announcements</h1>
      <p className="mt-1 text-slate-500">Latest updates from your courses and department.</p>

      <div className="mt-6 space-y-4">
        {announcements.map((item) => (
          <article key={item._id} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <h2 className="text-lg font-semibold text-slate-800">{item.title}</h2>
            <p className="mt-2 text-slate-600">{item.description}</p>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-500">
              <span>{new Date(item.date).toLocaleString()}</span>
              {item.course ? (
                <span className="rounded-full bg-blue-100 px-3 py-1 text-blue-700">
                  {item.course.code}
                </span>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default AnnouncementsPage;
