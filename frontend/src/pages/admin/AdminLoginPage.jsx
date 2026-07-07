import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { adminLogin } from "../../api/auth";

function AdminLoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    try {
      setLoading(true);
      await adminLogin(form);
      toast.success("Admin login successful");
      navigate("/admin/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page-shell fade-in">
      <form onSubmit={onSubmit} className="mx-auto mt-10 max-w-md rounded-xl border border-borderSoft bg-paper/95 p-7 shadow-soft">
        <h1 className="font-serif text-3xl">Admin Login</h1>
        <p className="mt-2 text-sm text-muted">Sign in to manage sealed letters.</p>

        <label className="mt-6 grid gap-1 text-sm text-muted">
          Email
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
            className="rounded-md border border-borderSoft bg-white/70 px-3 py-2 text-ink"
          />
        </label>

        <label className="mt-4 grid gap-1 text-sm text-muted">
          Password
          <input
            type="password"
            value={form.password}
            onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
            className="rounded-md border border-borderSoft bg-white/70 px-3 py-2 text-ink"
          />
        </label>

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full rounded-md bg-action px-4 py-2.5 text-white disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Login"}
        </button>
      </form>
    </main>
  );
}

export default AdminLoginPage;
