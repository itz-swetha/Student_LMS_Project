import { useEffect, useState } from "react";
import api from "../api";
import EmptyState from "../components/EmptyState";
import LoadingState from "../components/LoadingState";

function AssignmentsPage() {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadAssignments = async () => {
    try {
      const { data } = await api.get("/assignments");
      setAssignments(data);
    } catch (apiError) {
      setError(apiError?.response?.data?.message || "Failed to load assignments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAssignments();
  }, []);

  const handleSubmit = async (assignmentId) => {
    setMessage("");
    try {
      await api.post("/assignments/submit", { assignmentId, content: "Submitted from student portal." });
      setMessage("Assignment submitted successfully.");
      setLoading(true);
      await loadAssignments();
    } catch (apiError) {
      setMessage(apiError?.response?.data?.message || "Submission failed");
    }
  };

  if (loading) return <LoadingState text="Loading assignments..." />;
  if (error) return <p className="text-rose-600">{error}</p>;
  if (!assignments.length) return <EmptyState text="No assignments available." />;

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-800">Assignments</h1>
      <p className="mt-1 text-slate-500">Track and submit your assignments on time.</p>
      {message ? <p className="mt-3 text-sm text-blue-600">{message}</p> : null}

      <div className="mt-6 space-y-4">
        {assignments.map((item) => (
          <article key={item._id} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold text-slate-800">{item.title}</h2>
                <p className="mt-1 text-slate-600">{item.description}</p>
                <p className="mt-2 text-sm text-slate-500">
                  {item.course?.code} - {item.course?.title}
                </p>
                <p className="text-sm text-slate-400">
                  Due: {new Date(item.dueDate).toLocaleString()}
                </p>
              </div>
              <div className="text-right">
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-sm ${
                    item.submissionStatus === "Submitted"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {item.submissionStatus}
                </span>
                <div>
                  <button
                    type="button"
                    onClick={() => handleSubmit(item._id)}
                    disabled={item.submissionStatus === "Submitted"}
                    className="mt-3 rounded-xl bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400"
                  >
                    Submit
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default AssignmentsPage;
