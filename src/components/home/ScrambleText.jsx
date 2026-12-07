"use client";
import { useEffect, useState } from "react";

const GLYPHS = "!<>-_\\/[]{}=+*^?#01$%&";

// Renders the real text on the server, then "decodes" it in the browser:
// each letter cycles through glyphs before locking in, left to right.
export default function ScrambleText({ text, duration = 1100, delay = 350 }) {
  const [shown, setShown] = useState(text);

  useEffect(() => {
    let frame;
    let start;
    const step = (now) => {
      start ??= now;
      const t = Math.max(0, now - start - delay) / duration;
      const locked = Math.floor(t * text.length);
      setShown(
        [...text]
          .map((ch, i) =>
            ch === " " || i < locked
              ? ch
              : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
          )
          .join(""),
      );
      if (t < 1) frame = requestAnimationFrame(step);
      else setShown(text);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [text, duration, delay]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{shown}</span>
    </>
  );
}
