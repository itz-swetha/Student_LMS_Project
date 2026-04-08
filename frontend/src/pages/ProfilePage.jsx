import { useEffect, useState } from "react";
import api from "../api";
import LoadingState from "../components/LoadingState";
import useAuth from "../hooks/useAuth";

function ProfilePage() {
  const { student: authStudent } = useAuth();
  const [student, setStudent] = useState(null);
  const [form, setForm] = useState({ name: "", department: "", semester: 1 });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await api.get("/student/profile");
        setStudent(data);
        setForm({
          name: data.name,
          department: data.department,
          semester: data.semester,
        });
      } catch (apiError) {
        setError(apiError?.response?.data?.message || "Failed to load profile");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const { data } = await api.put("/student/profile", {
        ...form,
        semester: Number(form.semester),
      });
      setStudent(data);
      localStorage.setItem(
        "studentInfo",
        JSON.stringify({
          ...authStudent,
          name: data.name,
          department: data.department,
          semester: data.semester,
        })
      );
      setMessage("Profile updated successfully.");
    } catch (apiError) {
      setError(apiError?.response?.data?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingState text="Loading profile..." />;
  if (!student) return <p className="text-rose-600">{error || "Unable to load profile."}</p>;

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <h1 className="text-2xl font-bold text-slate-800">My Profile</h1>
        <div className="mt-5 space-y-3 text-slate-600">
          <p><span className="font-semibold text-slate-800">Name:</span> {student.name}</p>
          <p><span className="font-semibold text-slate-800">Email:</span> {student.email}</p>
          <p><span className="font-semibold text-slate-800">Roll Number:</span> {student.rollNumber}</p>
          <p><span className="font-semibold text-slate-800">Department:</span> {student.department}</p>
          <p><span className="font-semibold text-slate-800">Semester:</span> {student.semester}</p>
        </div>
      </section>

      <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <h2 className="text-xl font-semibold text-slate-800">Update Profile</h2>
        <form className="mt-4 space-y-3" onSubmit={handleSubmit}>
          <input
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
            required
          />
          <input
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500"
            placeholder="Department"
            value={form.department}
            onChange={(e) => setForm((prev) => ({ ...prev, department: e.target.value }))}
            required
          />
          <input
            type="number"
            min="1"
            max="12"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500"
            placeholder="Semester"
            value={form.semester}
            onChange={(e) => setForm((prev) => ({ ...prev, semester: e.target.value }))}
            required
          />
          {error ? <p className="text-sm text-rose-600">{error}</p> : null}
          {message ? <p className="text-sm text-emerald-600">{message}</p> : null}
          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-blue-600 px-5 py-3 text-white transition hover:bg-blue-700 disabled:opacity-70"
          >
            {saving ? "Saving..." : "Update Profile"}
          </button>
        </form>
      </section>
    </div>
  );
}

export default ProfilePage;
