import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import PageContainer from "../components/PageContainer";
import { useLetterContext } from "../context/LetterContext";

function StudentDetailsPage() {
  const navigate = useNavigate();
  const { details, setDetails } = useLetterContext();
  const [form, setForm] = useState(details);

  const onChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = (event) => {
    event.preventDefault();

    if (!form.name || !form.registerNumber || !form.department || !form.email) {
      toast.error("Please fill all required fields");
      return;
    }

    setDetails({
      ...form,
      registerNumber: form.registerNumber.toUpperCase().trim(),
      email: form.email.toLowerCase().trim(),
      name: form.name.trim(),
      phone: form.phone.trim(),
    });

    navigate("/write-letter");
  };

  return (
    <PageContainer>
      <div className="dfm-stepper">
        <span>1 · YOUR DETAILS</span>
        <span>2 · YOUR LETTER</span>
      </div>

      <form onSubmit={onSubmit} className="dfm-form-card">
        <h2 className="dfm-form-title">A few words about you</h2>
        <p className="dfm-form-subtitle">
          We'll use these details to send your letter to you on your graduation day.
        </p>

        <div className="dfm-form-grid">
          <label className="dfm-field dfm-col-2">
            <span>FULL NAME</span>
            <input
              name="name"
              value={form.name}
              onChange={onChange}
              placeholder="Your full name"
            />
          </label>

          <label className="dfm-field">
            <span>REGISTER NUMBER</span>
            <input
              name="registerNumber"
              value={form.registerNumber}
              onChange={onChange}
              placeholder="e.g. 26CS001"
            />
          </label>

          <label className="dfm-field">
            <span>DEPARTMENT</span>
            <select name="department" value={form.department} onChange={onChange}>
              <option value="">Choose one</option>
              <option value="B.Sc Computer Science">B.Sc Computer Science</option>
              <option value="BCA">BCA</option>
            </select>
          </label>

          <label className="dfm-field dfm-col-2">
            <span>EMAIL ADDRESS</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={onChange}
              placeholder="you@example.com"
            />
            <small>This is where your letter will arrive on graduation day.</small>
          </label>

          <label className="dfm-field dfm-col-2">
            <span>PHONE (OPTIONAL)</span>
            <input name="phone" value={form.phone} onChange={onChange} placeholder="Optional" />
            <small>Only used if we can't reach you by email.</small>
          </label>
        </div>

        <button type="submit" className="dfm-primary-btn dfm-full-btn">
          Continue →
        </button>
      </form>
    </PageContainer>
  );
}

export default StudentDetailsPage;
