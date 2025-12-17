import { useEffect } from "react";
import { Link } from "react-router-dom";
import ScreenshotRail from "../components/ScreenshotRail.jsx";

const screenshots = [
  { src: "/Photos1.jpg", alt: "SG FIND app screenshot 1" },
  { src: "/Photos2.jpg", alt: "SG FIND app screenshot 2" },
  { src: "/Photos3.jpg", alt: "SG FIND app screenshot 3" },
  { src: "/Photos4.jpg", alt: "SG FIND app screenshot 4" },
  { src: "/Photos5.jpg", alt: "SG FIND app screenshot 5" },
];

export default function Landing() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll("[data-reveal]"));
    if (!els.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.setAttribute("data-reveal", "in");
            obs.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
    );

    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>

      <section className="hero" id="top">
        <div className="container">
          <div className="hero-grid">
            <div>
              <span className="pill" data-reveal="out">
                <span className="dot"></span> iOS + Android • Community-powered
                recovery
              </span>

              <h1 className="h1" id="content" data-reveal="out">
                Lose it. Find it. Together.
              </h1>

              <p className="lead" data-reveal="out">
                <strong>FIND</strong> makes recovering lost items faster by
                combining <strong>community help</strong> with{" "}
                <strong>smart location trails</strong>, verification, and gentle
                nearby alerts.
              </p>

              <div className="cta-row" data-reveal="out">
                <a
                  className="btn primary"
                  href="mailto:sgfindapp@gmail.com?subject=SG%20FIND%20—%20Download%20links&body=Hi%20SG%20FIND%20team%2C%0A%0APlease%20share%20the%20iOS%20and%20Android%20download%20links.%0A%0AThanks!"
                >
                  Download <small>(email us)</small>
                </a>
                <Link className="btn ghost" to="/#how">
                  See how it works
                </Link>
                <Link className="btn ghost" to="/privacy">
                  Privacy Policy
                </Link>
                <Link className="btn ghost" to="/terms">
                  Terms
                </Link>
              </div>

              <div style={{ height: 16 }} />

              <div
                className="callout"
                role="note"
                aria-label="Privacy first"
                data-reveal="out"
              >
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 999,
                    marginTop: 6,
                    background:
                      "linear-gradient(180deg, var(--accent), var(--accent2))",
                  }}
                  aria-hidden="true"
                />
                <div>
                  <strong>Privacy-first by design.</strong>
                  <p>
                    Location history is only used to power features you choose
                    (like path sharing and nearby alerts), and we aim to
                    auto-delete location history after <strong>7 days</strong>.
                  </p>
                </div>
              </div>
            </div>

            <aside className="card" aria-label="At a glance" data-reveal="out">
              <div style={{ padding: 18 }}>
                <div className="kpi-grid">
                  <div className="kpi">
                    <strong>Lost + Found</strong>
                    <span>Report either in seconds</span>
                  </div>
                  <div className="kpi">
                    <strong>Path sharing</strong>
                    <span>Show your recent route</span>
                  </div>
                  <div className="kpi">
                    <strong>Verification</strong>
                    <span>Owners confirm matches</span>
                  </div>
                  <div className="kpi">
                    <strong>Gamified</strong>
                    <span>Points + leaderboard</span>
                  </div>
                </div>

                <div style={{ height: 14 }} />

                <div className="feat">
                  <h3>What’s different?</h3>
                  <p>
                    FIND is built around <strong>where you were</strong>—not
                    just where you think you lost it. That makes community
                    searches more focused and less random.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section" id="how" aria-label="How it works">
        <div className="container">
          <h2 data-reveal="out">How it works</h2>
          <p data-reveal="out">
            Post a lost item, share the route you walked, and let the community
            help you search with context. When someone finds it, you confirm the
            match before anything is handed over.
          </p>

          <div className="grid-3" role="list">
            <div className="feat" role="listitem" data-reveal="out">
              <h3>1) Create a lost or found post</h3>
              <p>Upload photos, add a description, and pin an approximate location.</p>
            </div>
            <div className="feat" role="listitem" data-reveal="out">
              <h3>2) Share your recent trail (optional)</h3>
              <p>Turn a vague guess into a focused search route for helpers.</p>
            </div>
            <div className="feat" role="listitem" data-reveal="out">
              <h3>3) Verify + coordinate safely</h3>
              <p>Owners review proof, then coordinate return (including WhatsApp).</p>
            </div>
          </div>

          <div data-reveal="out">
            <ScreenshotRail items={screenshots} />
          </div>
        </div>
      </section>

      <section className="section" id="features" aria-label="Features">
        <div className="container">
          <h2 data-reveal="out">Designed to make recovery actually work</h2>
          <p data-reveal="out">
            FIND blends community collaboration with location intelligence so
            people can help faster, safer, and with less guesswork.
          </p>

          <div className="grid-3" role="list">
            {[
              {
                title: "Smart location trail",
                body: "Share a visual breadcrumb trail of recent movement to make searches precise.",
              },
              {
                title: "Nearby alerts (geofencing)",
                body: "Get nudges when you’re near reported lost-item zones—passive community search.",
              },
              {
                title: "Search heatmap",
                body: "Visualize what’s been covered vs. unexplored to avoid duplicate effort.",
              },
              {
                title: "Secure verification",
                body: "Finders submit proof; owners confirm the match before return.",
              },
              {
                title: "Gamification",
                body: "Points, achievements, and a leaderboard make helping feel rewarding.",
              },
              {
                title: "Built for privacy",
                body: "You control what you share. Location history is intended to auto-delete after 7 days.",
              },
            ].map((f) => (
              <div className="feat" key={f.title} role="listitem" data-reveal="out">
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="privacy" aria-label="Privacy and safety">
        <div className="container">
          <h2 data-reveal="out">Privacy &amp; safety</h2>
          <p data-reveal="out">
            FIND works best when you opt in to features like location trail
            sharing—but you stay in control. We’re committed to collecting the
            minimum needed to deliver the experience.
          </p>

          <div className="grid-3" role="list">
            <div className="feat" role="listitem" data-reveal="out">
              <h3>Permission-based location</h3>
              <p>
                Location is used only with your permission for trails, nearby
                alerts, and search sessions.
              </p>
            </div>
            <div className="feat" role="listitem" data-reveal="out">
              <h3>Automatic deletion target</h3>
              <p>
                We aim to auto-delete location history after <strong>7 days</strong>.
              </p>
            </div>
            <div className="feat" role="listitem" data-reveal="out">
              <h3>Transparent policies</h3>
              <p>
                Read the details in <Link to="/privacy">Privacy Policy</Link> and{" "}
                <Link to="/terms">Terms</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="faq" aria-label="Frequently asked questions">
        <div className="container">
          <h2 data-reveal="out">FAQ</h2>
          <p data-reveal="out">Quick answers to the most common questions.</p>

          <div className="grid-3">
            <details className="faq" data-reveal="out">
              <summary>Is location tracking required?</summary>
              <p>
                No. You can post lost/found items without sharing a trail, but
                trail sharing can improve recovery odds. You control permissions
                in your device settings.
              </p>
            </details>
            <details className="faq" data-reveal="out">
              <summary>How do you prevent fake claims?</summary>
              <p>
                Finders submit proof (like a photo); owners review and confirm
                the match before coordinating return.
              </p>
            </details>
            <details className="faq" data-reveal="out">
              <summary>How do I contact the team?</summary>
              <p>
                Email us at <a href="mailto:sgfindapp@gmail.com">sgfindapp@gmail.com</a>.
              </p>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}


