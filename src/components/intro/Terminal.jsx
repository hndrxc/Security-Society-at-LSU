"use client";

import { useEffect, useRef } from "react";

const PROMPT = "$";

function tone(line) {
  if (/unknown command|denied|error|not found|failed/i.test(line)) return "is-error";
  if (/added .+ packages|ready on|✔|open|cracked/i.test(line)) return "is-ok";
  return "";
}

function Lines({ lines }) {
  return lines.map((line, i) => (
    <div key={i} className={`intro-term-out ${tone(line)}`}>
      {line}
    </div>
  ));
}

// Decorative intro terminal. The timeline owns all timing: `command` is the
// slice typed so far and `output` the lines revealed so far. Starts full
// screen, then docks as a window in the top-right corner on desktop or a
// bottom sheet on mobile.
export default function Terminal({ command, output, docked, history }) {
  const screenRef = useRef(null);

  useEffect(() => {
    const el = screenRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [history, command, output]);

  return (
    <div
      data-intro-terminal
      aria-hidden="true"
      className={`intro-term ${docked ? "is-docked" : "is-full"}`}
    >
      <div className="intro-term-bar">
        <span className="intro-term-dot" />
        <span className="intro-term-dot" />
        <span className="intro-term-dot" />
        <span className="intro-term-title">hacker@ssl: ~/ssl</span>
      </div>
      <div ref={screenRef} className="intro-term-screen">
        {history.map((step, i) => (
          <div key={i}>
            <div className="intro-term-prompt">
              <span className="intro-term-sigil">{PROMPT}</span> {step.command}
            </div>
            <Lines lines={step.output} />
          </div>
        ))}
        <div className="intro-term-prompt">
          <span className="intro-term-sigil">{PROMPT}</span> {command}
          <span className="intro-term-cursor" />
        </div>
        <Lines lines={output} />
      </div>
    </div>
  );
}
