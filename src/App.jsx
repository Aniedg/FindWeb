import { Route, Routes, useLocation } from "react-router-dom";
import { useEffect, useMemo } from "react";
import Topbar from "./components/Topbar.jsx";
import Footer from "./components/Footer.jsx";
import Landing from "./pages/Landing.jsx";
import Privacy from "./pages/Privacy.jsx";
import Terms from "./pages/Terms.jsx";
import NotFound from "./pages/NotFound.jsx";
import { useActiveSection } from "./hooks/useActiveSection.js";

function scrollToHash(hash) {
  if (!hash) return;
  const id = hash.startsWith("#") ? hash.slice(1) : hash;
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function App() {
  const location = useLocation();
  const onHome = location.pathname === "/";

  const sectionIds = useMemo(() => ["how", "features", "privacy", "faq"], []);
  const active = useActiveSection(onHome ? sectionIds : []);

  useEffect(() => {
    const titles = {
      "/": "SG FIND — Lose it. Find it. Together.",
      "/privacy": "SG FIND — Privacy Policy",
      "/terms": "SG FIND — Terms & Conditions",
    };
    document.title = titles[location.pathname] || "SG FIND";
  }, [location.pathname]);

  useEffect(() => {
    // When navigating to /#section, scroll after route renders.
    if (location.pathname !== "/") return;
    if (!location.hash) return;
    const t = window.setTimeout(() => scrollToHash(location.hash), 0);
    return () => window.clearTimeout(t);
  }, [location.pathname, location.hash]);

  return (
    <>
      <Topbar activeSectionId={active} />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}


