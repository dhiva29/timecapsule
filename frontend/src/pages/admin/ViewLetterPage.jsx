import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/client";

function ViewLetterPage() {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const [studentRes, logsRes] = await Promise.all([
          api.get(`/admin/students/${id}`),
          api.get(`/admin/students/${id}/logs`),
        ]);
        setStudent(studentRes.data);
        setLogs(logsRes.data.items || []);
      } catch (error) {
        toast.error(error.response?.data?.message || "Failed to load letter");
      }
    };

    load();
  }, [id]);

  if (!student) {
    return (
      <main className="page-shell">
        <p className="text-muted">Loading...</p>
      </main>
    );
  }

  return (
    <main className="page-shell fade-in">
      <section className="mx-auto max-w-3xl rounded-xl border border-borderSoft bg-paper/95 p-7 shadow-soft">
        <div className="flex items-center justify-between gap-3">
          <h1 className="font-serif text-4xl text-ink">Letter View</h1>
          <Link to="/admin/dashboard" className="rounded-md border border-borderSoft px-3 py-2 text-sm">
            Back to Dashboard
          </Link>
        </div>

        <div className="mt-5 grid gap-1 text-sm text-muted">
          <p>
            <span className="font-semibold text-ink">Student Name:</span> {student.name}
          </p>
          <p>
            <span className="font-semibold text-ink">Department:</span> {student.department}
          </p>
          <p>
            <span className="font-semibold text-ink">Submission Date:</span>{" "}
            {new Date(student.createdAt).toLocaleString()}
          </p>
          <p>
            <span className="font-semibold text-ink">Time Capsule ID:</span> {student.timeCapsuleId}
          </p>
        </div>

        <article className="mt-6 whitespace-pre-wrap rounded-md border border-borderSoft bg-white/65 p-5 text-[17px] leading-8 text-ink">
          {student.letter}
        </article>

        <section className="mt-6 rounded-md border border-borderSoft bg-card/40 p-4">
          <h2 className="font-serif text-2xl">Delivery Logs</h2>
          {logs.length === 0 && <p className="mt-2 text-sm text-muted">No delivery logs available.</p>}
          {logs.map((log) => (
            <div key={log._id} className="mt-2 text-sm text-muted">
              <p>
                {new Date(log.sentAt).toLocaleString()} - {log.status}
              </p>
              {log.error && <p className="text-red-700">{log.error}</p>}
            </div>
          ))}
        </section>
      </section>
    </main>
  );
}

export default ViewLetterPage;
