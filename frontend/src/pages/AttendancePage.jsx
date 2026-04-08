import { useEffect, useState } from "react";
import api from "../api";
import EmptyState from "../components/EmptyState";
import LoadingState from "../components/LoadingState";

function AttendancePage() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const { data } = await api.get("/attendance");
        setRecords(data);
      } catch (apiError) {
        setError(apiError?.response?.data?.message || "Failed to load attendance");
      } finally {
        setLoading(false);
      }
    };
    fetchAttendance();
  }, []);

  if (loading) return <LoadingState text="Loading attendance..." />;
  if (error) return <p className="text-rose-600">{error}</p>;
  if (!records.length) return <EmptyState text="No attendance records available." />;

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-800">Attendance</h1>
      <p className="mt-1 text-slate-500">Course-wise attendance overview.</p>

      <div className="mt-6 overflow-x-auto rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-left text-slate-500">
              <th className="p-3">Course</th>
              <th className="p-3">Total Classes</th>
              <th className="p-3">Attended</th>
              <th className="p-3">Percentage</th>
            </tr>
          </thead>
          <tbody>
            {records.map((item) => (
              <tr key={item._id} className="border-b border-slate-100">
                <td className="p-3">{item.course?.code}</td>
                <td className="p-3">{item.totalClasses}</td>
                <td className="p-3">{item.attendedClasses}</td>
                <td className="p-3">
                  <div className="w-56">
                    <div className="mb-1 text-xs text-slate-500">{item.percentage}%</div>
                    <div className="h-2 rounded-full bg-slate-200">
                      <div
                        className={`h-2 rounded-full ${
                          item.percentage >= 75 ? "bg-emerald-500" : "bg-amber-500"
                        }`}
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AttendancePage;
