import { useNavigate } from "react-router-dom";
import PageContainer from "../components/PageContainer";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <PageContainer>
      <section className="text-center">
        <p className="dfm-kicker">Dear Future Me</p>
        <h1 className="dfm-title">A letter to the person you'll become.</h1>
        <p className="dfm-subline">An initiative by Dhivakar Rajaram · Alumnus, Batch of 2024</p>

        <article className="dfm-event-card">
          <p className="dfm-event-kicker">ALUMNI INTERACTIVE SESSION</p>
          <h2 className="dfm-event-title">Government Arts College, Karur</h2>
          <p className="dfm-event-dept">B.Sc. Computer Science &amp; BCA</p>

          <div className="dfm-event-grid">
            <div>
              <p className="dfm-label">DATE</p>
              <p>7 July 2026</p>
            </div>
            <div>
              <p className="dfm-label">VENUE</p>
              <p>Computer Laboratory</p>
            </div>
            <div className="dfm-span-2">
              <p className="dfm-label">SPEAKER</p>
              <p>
                Dhivakar Rajaram <span className="dfm-muted">- Alumnus</span>
              </p>
            </div>
          </div>
        </article>

        <div className="dfm-intro-copy">
          <p>Today is one of your first days in college.</p>
          <p>Years from now, you'll become someone completely different.</p>
          <p>Take a few minutes to write a letter to that future version of yourself.</p>
          <p>Your words will remain safely sealed until graduation.</p>
          <p>On that day, you'll receive this exact letter as a reminder of where everything began.</p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/student-details")}
          className="dfm-primary-btn"
        >
          Start Writing →
        </button>

        <footer className="dfm-footer-note">
          <p>Every big journey begins with a small promise.</p>
          <p>An initiative by Dhivakar Rajaram.</p>
        </footer>
      </section>
    </PageContainer>
  );
}

export default LandingPage;
