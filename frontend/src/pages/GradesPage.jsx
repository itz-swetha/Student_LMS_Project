import { useEffect, useState } from "react";
import api from "../api";
import EmptyState from "../components/EmptyState";
import LoadingState from "../components/LoadingState";

function GradesPage() {
  const [grades, setGrades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchGrades = async () => {
      try {
        const { data } = await api.get("/grades");
        setGrades(data);
      } catch (apiError) {
        setError(apiError?.response?.data?.message || "Failed to load grades");
      } finally {
        setLoading(false);
      }
    };
    fetchGrades();
  }, []);

  // Group grades by semester
  const groupedGrades = grades.reduce((acc, grade) => {
    const semester = grade.course?.semester || "Unknown";
    if (!acc[semester]) acc[semester] = [];
    acc[semester].push(grade);
    return acc;
  }, {});

  // Sort semesters descending
  const sortedSemesters = Object.keys(groupedGrades).sort((a, b) => b - a);

  if (loading) return <LoadingState text="Loading grades..." />;
  if (error) return <p className="text-rose-600">{error}</p>;
  if (!grades.length) return <EmptyState text="No grades available yet." />;

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-800">Grades</h1>
      <p className="mt-1 text-slate-500">Assignment and exam performance by semester.</p>

      {sortedSemesters.map((semester) => (
        <div key={semester} className="mt-6">
          <h2 className="text-xl font-semibold text-slate-700">Semester {semester}</h2>
          <div className="mt-4 overflow-x-auto rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-slate-500">
                  <th className="p-3">Course</th>
                  <th className="p-3">Assignment Marks</th>
                  <th className="p-3">Exam Marks</th>
                  <th className="p-3">Total Grade</th>
                </tr>
              </thead>
              <tbody>
                {groupedGrades[semester].map((item) => (
                  <tr key={item._id} className="border-b border-slate-100">
                    <td className="p-3">{item.course?.code} - {item.course?.title}</td>
                    <td className="p-3">{item.assignmentMarks}</td>
                    <td className="p-3">{item.examMarks}</td>
                    <td className="p-3">
                      <span className="rounded-full bg-blue-100 px-3 py-1 text-blue-700">
                        {item.totalGrade}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}

export default GradesPage;
