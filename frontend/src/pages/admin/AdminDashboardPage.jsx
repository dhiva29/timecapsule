import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/client";
import { adminLogout } from "../../api/auth";

function StatCard({ title, value }) {
  return (
    <article className="rounded-md border border-borderSoft bg-card/70 p-4">
      <h3 className="text-sm text-muted">{title}</h3>
      <p className="mt-1 text-2xl font-semibold text-ink">{value}</p>
    </article>
  );
}

function downloadBlob(data, filename, contentType) {
  const blob = new Blob([data], { type: contentType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

function AdminDashboardPage() {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");

  const load = async () => {
    try {
      setLoading(true);
      const [statsRes, listRes] = await Promise.all([
        api.get("/admin/stats"),
        api.get("/admin/students", { params: { search, department, limit: 200 } }),
      ]);
      setStats(statsRes.data);
      setRows(listRes.data.items || []);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onSearch = async (event) => {
    event.preventDefault();
    await load();
  };

  const pendingCount = useMemo(() => rows.filter((row) => !row.isMailSent).length, [rows]);

  const sendMail = async (id) => {
    try {
      await api.post(`/admin/students/${id}/send`);
      toast.success("Mail sent");
      load();
    } catch (error) {
      toast.error(error.response?.data?.message || "Sending failed");
    }
  };

  const resendMail = async (id) => {
    try {
      await api.post(`/admin/students/${id}/resend`);
      toast.success("Mail resent");
      load();
    } catch (error) {
      toast.error(error.response?.data?.message || "Resend failed");
    }
  };

  const deleteRow = async (id) => {
    if (!window.confirm("Delete this letter permanently?")) return;
    try {
      await api.delete(`/admin/students/${id}`);
      toast.success("Deleted");
      load();
    } catch (error) {
      toast.error(error.response?.data?.message || "Delete failed");
    }
  };

  const sendAll = async () => {
    if (
      !window.confirm(
        "This will send graduation letters to every student whose letter has not yet been delivered."
      )
    ) {
      return;
    }

    try {
      const res = await api.post("/admin/students/send-all-pending");
      toast.success(`Completed: sent ${res.data.sent}, failed ${res.data.failed}`);
      load();
    } catch (error) {
      toast.error(error.response?.data?.message || "Bulk send failed");
    }
  };

  const updateEmail = async (id, currentEmail) => {
    const email = window.prompt("Enter new email", currentEmail);
    if (!email || email === currentEmail) return;
    try {
      await api.patch(`/admin/students/${id}/email`, { email });
      toast.success("Email updated");
      load();
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
    }
  };

  const previewEmail = async (id) => {
    try {
      const res = await api.get(`/admin/students/${id}/email-preview`);
      alert(`${res.data.subject}\n\n${res.data.text}`);
    } catch (error) {
      toast.error("Preview unavailable");
    }
  };

  const exportFile = async (type) => {
    try {
      const res = await api.get(`/admin/exports/${type}`, { responseType: "blob" });
      const ext = type === "excel" ? "xlsx" : type;
      const mime =
        type === "csv"
          ? "text/csv"
          : type === "excel"
            ? "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            : "application/pdf";
      downloadBlob(res.data, `letters-export.${ext}`, mime);
    } catch (error) {
      toast.error("Export failed");
    }
  };

  const logout = () => {
    adminLogout();
    navigate("/admin/login");
  };

  return (
    <main className="page-shell fade-in">
      <section className="rounded-xl border border-borderSoft bg-paper/95 p-6 shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-serif text-4xl text-ink">Admin Dashboard</h1>
            <p className="text-muted">Dear Future Me - Government Arts College</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={sendAll} className="rounded-md bg-action px-3 py-2 text-sm text-white">
              Send All Pending Letters
            </button>
            <button onClick={logout} className="rounded-md border border-borderSoft px-3 py-2 text-sm">
              Logout
            </button>
          </div>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-4">
          <StatCard title="Total Letters" value={stats?.totalLetters || 0} />
          <StatCard title="Pending Emails" value={stats?.pendingEmails || 0} />
          <StatCard title="Emails Sent" value={stats?.emailsSent || 0} />
          <StatCard title="Departments" value={stats?.departments?.length || 0} />
        </div>

        <form onSubmit={onSearch} className="mt-6 grid gap-3 md:grid-cols-[1fr,220px,auto]">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, register number, department, email..."
            className="rounded-md border border-borderSoft bg-white/80 px-3 py-2"
          />
          <select value={department} onChange={(e) => setDepartment(e.target.value)} className="rounded-md border border-borderSoft bg-white/80 px-3 py-2">
            <option value="">All Departments</option>
            <option value="B.Sc Computer Science">B.Sc Computer Science</option>
            <option value="BCA">BCA</option>
          </select>
          <button className="rounded-md bg-action px-4 py-2 text-white">Search</button>
        </form>

        <div className="mt-4 flex flex-wrap gap-2">
          <button onClick={() => exportFile("csv")} className="rounded-md border border-borderSoft px-3 py-2 text-sm">Export CSV</button>
          <button onClick={() => exportFile("excel")} className="rounded-md border border-borderSoft px-3 py-2 text-sm">Export Excel</button>
          <button onClick={() => exportFile("pdf")} className="rounded-md border border-borderSoft px-3 py-2 text-sm">Export PDF</button>
          <span className="ml-auto text-sm text-muted">Pending in current view: {pendingCount}</span>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-borderSoft text-muted">
                <th className="px-2 py-3">Time Capsule ID</th>
                <th className="px-2 py-3">Name</th>
                <th className="px-2 py-3">Register Number</th>
                <th className="px-2 py-3">Department</th>
                <th className="px-2 py-3">Email</th>
                <th className="px-2 py-3">Submitted On</th>
                <th className="px-2 py-3">Mail Status</th>
                <th className="px-2 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {!loading &&
                rows.map((row) => (
                  <tr key={row._id} className="border-b border-borderSoft/70">
                    <td className="px-2 py-3">{row.timeCapsuleId}</td>
                    <td className="px-2 py-3">{row.name}</td>
                    <td className="px-2 py-3">{row.registerNumber}</td>
                    <td className="px-2 py-3">{row.department}</td>
                    <td className="px-2 py-3">{row.email}</td>
                    <td className="px-2 py-3">{new Date(row.createdAt).toLocaleDateString()}</td>
                    <td className="px-2 py-3">{row.isMailSent ? "Sent" : "Pending"}</td>
                    <td className="px-2 py-3">
                      <div className="flex flex-wrap gap-1">
                        <Link to={`/admin/letters/${row._id}`} className="rounded border border-borderSoft px-2 py-1">
                          View
                        </Link>
                        {!row.isMailSent && (
                          <button onClick={() => sendMail(row._id)} className="rounded border border-borderSoft px-2 py-1">
                            Send
                          </button>
                        )}
                        {row.isMailSent && (
                          <button onClick={() => resendMail(row._id)} className="rounded border border-borderSoft px-2 py-1">
                            Resend
                          </button>
                        )}
                        <button onClick={() => updateEmail(row._id, row.email)} className="rounded border border-borderSoft px-2 py-1">
                          Edit Email
                        </button>
                        <button onClick={() => previewEmail(row._id)} className="rounded border border-borderSoft px-2 py-1">
                          Preview
                        </button>
                        <button onClick={() => deleteRow(row._id)} className="rounded border border-red-300 px-2 py-1 text-red-700">
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
          {!loading && rows.length === 0 && <p className="py-6 text-center text-muted">No records found.</p>}
          {loading && <p className="py-6 text-center text-muted">Loading...</p>}
        </div>
      </section>
    </main>
  );
}

export default AdminDashboardPage;
