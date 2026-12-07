"use client";
import { useEffect, useState } from "react";

// A small bobbing arrow at the bottom of the landing view that hints there is
// more below (the footer). It fades out as soon as the visitor starts
// scrolling.
export default function ScrollHint({ targetId }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const update = () => setHidden(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <a
      href={`#${targetId}`}
      className="lab-scroll-hint"
      data-intro-layer="footer"
      data-hidden={hidden || undefined}
      aria-label="Scroll down"
      tabIndex={hidden ? -1 : undefined}
      onClick={(e) => {
        const target = document.getElementById(targetId);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", `#${targetId}`);
      }}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
        aria-hidden="true"
      >
        <path d="M12 4v15M5 12l7 7 7-7" />
      </svg>
    </a>
  );
}
