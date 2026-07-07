import { useNavigate } from "react-router-dom";
import PageContainer from "../components/PageContainer";
import EnvelopeIllustration from "../components/EnvelopeIllustration";
import { useLetterContext } from "../context/LetterContext";

function ConfirmationPage() {
  const navigate = useNavigate();
  const { submission } = useLetterContext();

  if (!submission) {
    navigate("/");
    return null;
  }

  return (
    <PageContainer>
      <section className="mx-auto max-w-2xl rounded-xl border border-borderSoft bg-paper/95 p-8 text-center shadow-soft">
        <EnvelopeIllustration />
        <h2 className="mt-6 font-serif text-4xl text-ink">Your letter has been sealed.</h2>
        <p className="mx-auto mt-4 max-w-xl leading-8 text-muted">
          Thank you for taking part in today's alumni session. Your letter has been safely stored.
          When you graduate, you'll receive this exact letter in your email. We hope your future self
          smiles while reading it.
        </p>

        <div className="mt-8 rounded-md border border-borderSoft bg-card/70 p-5 text-left">
          <p>
            <span className="font-semibold text-ink">Submission Date:</span> 7 July 2026
          </p>
          <p className="mt-2">
            <span className="font-semibold text-ink">Time Capsule ID:</span> {submission.timeCapsuleId}
          </p>
          <p className="mt-2 text-muted">Keep this ID safe.</p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/closing")}
          className="mt-8 rounded-md bg-action px-6 py-2.5 text-white transition hover:opacity-90"
        >
          Finish
        </button>
      </section>
    </PageContainer>
  );
}

export default ConfirmationPage;
