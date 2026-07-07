import { useNavigate } from "react-router-dom";
import PageContainer from "../components/PageContainer";
import { useLetterContext } from "../context/LetterContext";

function ClosingPage() {
  const navigate = useNavigate();
  const { resetAll } = useLetterContext();

  const goHome = () => {
    resetAll();
    navigate("/");
  };

  return (
    <PageContainer>
      <section className="mx-auto max-w-2xl rounded-xl border border-borderSoft bg-paper/95 p-9 text-center shadow-soft">
        <h2 className="font-serif text-4xl text-ink">One day, your future self will open this letter.</h2>
        <p className="mt-4 text-xl italic text-muted">Until then...</p>

        <div className="mt-6 space-y-1 text-lg text-ink">
          <p>Keep learning.</p>
          <p>Keep building.</p>
          <p>Keep believing.</p>
          <p className="pt-2">We'll keep your words safe.</p>
        </div>

        <p className="mt-8 text-muted">
          Thank you for being part of the Government Arts College Alumni Interactive Session.
        </p>
        <p className="mt-1 text-muted">An initiative by Dhivakar Rajaram.</p>

        <button
          type="button"
          onClick={goHome}
          className="mt-8 rounded-md bg-action px-6 py-2.5 text-white transition hover:opacity-90"
        >
          Return Home
        </button>
      </section>
    </PageContainer>
  );
}

export default ClosingPage;
