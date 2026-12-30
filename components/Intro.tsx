"use client";

import { useEffect, useState } from "react";

export default function Intro() {
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    function skip() {
      setFinished(true);
    }
    if (location.hash || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      skip();
      return;
    }
    if (finished) return;
    window.addEventListener("keydown", skip);
    window.addEventListener("scroll", skip, { passive: true });
    return () => {
      window.removeEventListener("keydown", skip);
      window.removeEventListener("scroll", skip);
    };
  }, [finished]);

  if (finished) return null;
  return (
    <button
      type="button"
      className="splash"
      aria-label="Skip intro"
      onClick={() => setFinished(true)}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setFinished(true);
      }}
    >
      <span className="splash-mark" aria-hidden="true">
        <span>Y</span><span>K</span><span>.</span>
      </span>
      <span className="splash-track" aria-hidden="true" />
      <span className="mono">Skip intro ↗</span>
    </button>
  );
}
