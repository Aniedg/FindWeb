import { Link } from "react-router-dom";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer" aria-label="Footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <strong>SG FIND</strong>
            <div style={{ height: 6 }} />
            <span>Community-powered lost &amp; found for Singapore.</span>
          </div>
          <div className="nav" aria-label="Footer links">
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
            <a href="mailto:sgfindapp@gmail.com">Contact</a>
          </div>
        </div>
        <div style={{ height: 10 }} />
        <div style={{ color: "var(--muted2)", fontSize: 13 }}>
          © {year} SG FIND. All rights reserved.
        </div>
      </div>
    </footer>
  );
}


