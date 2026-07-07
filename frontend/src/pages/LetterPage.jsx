import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import DOMPurify from "dompurify";
import PageContainer from "../components/PageContainer";
import { useLetterContext } from "../context/LetterContext";
import api from "../api/client";

function LetterPage() {
  const navigate = useNavigate();
  const { details, letter, setLetter, setSubmission } = useLetterContext();
  const [loading, setLoading] = useState(false);
  const minimumChars = 120;
  const charsRemaining = Math.max(minimumChars - letter.trim().length, 0);

  if (!details.name || !details.registerNumber || !details.department || !details.email) {
    navigate("/student-details");
    return null;
  }

  const onSubmit = async (event) => {
    event.preventDefault();

    if (!letter || letter.trim().length < minimumChars) {
      toast.error(`Please write at least ${minimumChars} characters`);
      return;
    }

    try {
      setLoading(true);
      const payload = {
        ...details,
        letter: DOMPurify.sanitize(letter).trim(),
      };
      const res = await api.post("/students/submit", payload);
      setSubmission(res.data.data);
      toast.success("Your letter has been sealed");
      navigate("/confirmation");
    } catch (error) {
      toast.error(error.response?.data?.message || "Submission failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageContainer>
      <div className="dfm-stepper">
        <span>1 · YOUR DETAILS</span>
        <span>2 · YOUR LETTER</span>
      </div>

      <form onSubmit={onSubmit} className="dfm-form-card dfm-letter-card">
        <h2 className="dfm-form-title">Dear Future Me,</h2>

        <div className="dfm-letter-surface">
          {!letter && (
            <div className="dfm-letter-guide" aria-hidden="true">
              <p>Write honestly.</p>
              <p>Who do you want to become?</p>
              <p>What dreams do you have today?</p>
              <p>What kind of life are you trying to build?</p>
              <p>What promises are you making to yourself?</p>
              <p>What do you hope you'll remember years from now?</p>
              <p className="dfm-guide-gap">Write anything.</p>
              <p>No one will judge you.</p>
            </div>
          )}

          <textarea
            value={letter}
            onChange={(e) => setLetter(e.target.value)}
            placeholder=""
            className="dfm-letter-area"
          />
        </div>

        <div className="dfm-letter-meta">
          <p className="dfm-sign">- {details.name || "Student Name"}</p>
          <p className="dfm-count">
            {charsRemaining > 0
              ? `Please write at least ${charsRemaining} more characters.`
              : "Looks good. You can seal your letter."}
          </p>
        </div>

        <div className="dfm-letter-actions">
          <button type="button" onClick={() => navigate("/student-details")} className="dfm-ghost-btn">
            ← Back
          </button>
          <button type="submit" disabled={loading || charsRemaining > 0} className="dfm-primary-btn dfm-seal-btn">
            {loading ? "Sealing..." : "Seal My Letter"}
          </button>
        </div>
      </form>
    </PageContainer>
  );
}

export default LetterPage;
