import { useMemo, useRef } from "react";

export default function ScreenshotRail({ items }) {
  const ref = useRef(null);
  const step = useMemo(() => 340, []);

  const scrollBy = (dx) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dx, behavior: "smooth" });
  };

  return (
    <div className="rail" aria-label="App screenshots">
      <button
        type="button"
        className="rail-btn left"
        onClick={() => scrollBy(-step)}
        aria-label="Scroll screenshots left"
      >
        ←
      </button>
      <button
        type="button"
        className="rail-btn right"
        onClick={() => scrollBy(step)}
        aria-label="Scroll screenshots right"
      >
        →
      </button>
      <div className="rail-fade left" aria-hidden="true" />
      <div className="rail-fade right" aria-hidden="true" />
      <div className="shots" ref={ref}>
        {items.map((s) => (
          <div className="shot" key={s.src}>
            <img src={s.src} alt={s.alt} loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  );
}


