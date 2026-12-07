"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useIntro } from "./useIntro";
import "./intro.css";

// Intro host, mounted once in the root layout. Renders the ink shell with the
// boot cursor, a fullscreen hit area (any click skips), the Skip control and
// a polite live region. The scenes are fetched only when a run starts. Outside
// a run, intro.css keeps all of this hidden.
const loadScene = () => import("./IntroOverlay");
const IntroOverlay = dynamic(() => loadScene().then((m) => m.default), {
  ssr: false,
});

export default function IntroGate() {
  const skipRef = useRef(null);
  const liveRegionRef = useRef(null);
  const { status, current, skip } = useIntro({
    skipRef,
    liveRegionRef,
    loadScene,
  });

  return (
    <div className="intro-host">
      <div className="intro-shell" aria-hidden="true" />
      <div className="intro-hitarea" aria-hidden="true" />
      {status === "running" ? <IntroOverlay current={current} /> : null}
      <div className="intro-controls">
        <button
          ref={skipRef}
          type="button"
          className="intro-skip"
          onClick={skip}
          aria-label="Skip intro"
        >
          Skip
        </button>
        <kbd className="intro-kbd">Esc</kbd>
      </div>
      <div ref={liveRegionRef} className="sr-only" aria-live="polite" />
    </div>
  );
}
