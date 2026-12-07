"use client";

import { CHEVRON_PATH, KEY_S_PATH, L_PATH, S_PATH } from "@/components/brand/Logo";

const HELLOS = {
  bash: `echo "hello"`,
  c: `printf("hello\\n");`,
  asm: `mov rsi, hello`,
  python: `print("hello")`,
};

// The welcome moment: hellos in a few languages swap in place, settle into
// "hello." in Plex Mono, the >SSL mark draws itself stroke by stroke and
// fills, then splits along the S/S seam to open the page.
export default function Welcome({ phase }) {
  const isHello = phase in HELLOS;
  const settling = phase === "hello" || phase === "draw";
  const drawing = phase === "draw" || phase === "split";
  const split = phase === "split";

  return (
    <div aria-hidden="true" className="intro-welcome">
      <div className={`intro-welcome-scrim ${split ? "is-clear" : ""}`} />

      {isHello && (
        <div key={phase} className="intro-hello">
          {HELLOS[phase]}
        </div>
      )}

      {settling && (
        <>
          {phase === "hello" && (
            <div key="outgoing" className="intro-hello intro-hello-exit">
              {HELLOS.python}
            </div>
          )}
          <div className={`intro-settle-wrap ${phase === "draw" ? "is-fading" : ""}`}>
            <div className="intro-settle">hello.</div>
          </div>
        </>
      )}

      {drawing && (
        <svg
          className={`intro-mark ${phase === "draw" ? "is-drawing" : "is-drawn"}`}
          viewBox="79 105 1178 293"
          fill="none"
        >
          <g className={`intro-mark-part ${split ? "is-split-a" : ""}`}>
            <path className="intro-mark-path is-white" d={CHEVRON_PATH} pathLength={1} />
            <path className="intro-mark-path" style={{ "--d": "90ms" }} d={S_PATH} pathLength={1} />
          </g>
          <g className={`intro-mark-part ${split ? "is-split-b" : ""}`}>
            <path
              className="intro-mark-path"
              style={{ "--d": "180ms" }}
              transform="translate(356 0)"
              fillRule="evenodd"
              d={KEY_S_PATH}
              pathLength={1}
            />
            <path className="intro-mark-path" style={{ "--d": "270ms" }} d={L_PATH} pathLength={1} />
          </g>
        </svg>
      )}
    </div>
  );
}
