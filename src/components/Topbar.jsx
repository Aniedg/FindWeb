import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Topbar({ activeSectionId }) {
  const location = useLocation();
  const onHome = location.pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        setScrolled(window.scrollY > 8);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const sectionLink = (to, label, sectionId) => {
    const ariaCurrent =
      onHome && sectionId && activeSectionId === sectionId ? "page" : undefined;

    return (
      <Link to={to} aria-current={ariaCurrent}>
        {label}
      </Link>
    );
  };

  return (
    <div className={`topbar${scrolled ? " scrolled" : ""}`}>
      <div className="container">
        <div className="topbar-inner">
          <Link className="brand" to="/" aria-label="SG FIND Home">
            <span className="logo" aria-hidden="true"></span>
            <span>SG FIND</span>
          </Link>

          <nav className="nav" aria-label="Primary">
            {onHome ? null : (
              <>
                <Link to="/">Home</Link>
                <Link to="/privacy">Privacy</Link>
                <Link to="/terms">Terms</Link>
              </>
            )}
            <a
              className="btn primary"
              href="mailto:sgfindapp@gmail.com?subject=SG%20FIND%20—%20App%20download%20links"
            >
              Get the app <small>(request links)</small>
            </a>
          </nav>
        </div>
      </div>
    </div>
  );
}


