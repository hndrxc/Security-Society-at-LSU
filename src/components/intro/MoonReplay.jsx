"use client";

import Link from "next/link";
import { requestIntroReplay } from "./storage";

// The replay control lives inside the moon: the dithered horizon circle in
// the bottom-right corner. Hovering it wakes the moon up; clicking replays
// the intro. Off the home page it is a client-side link home, and the queued
// replay starts once "/" mounts.
export default function MoonReplay() {
  return (
    <Link
      href="/"
      className="moon-replay"
      data-intro-layer="moon"
      aria-label="Replay intro"
      title="Replay intro"
      onClick={(event) => {
        requestIntroReplay();
        if (window.location.pathname === "/") event.preventDefault();
      }}
    >
      <span className="moon-replay-label" aria-hidden="true">
        Replay
      </span>
      <span className="moon-replay-orb" aria-hidden="true">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="square"
        >
          <path d="M4 12a8 8 0 1 0 2.4-5.7" />
          <path d="M4 3v5h5" />
        </svg>
      </span>
    </Link>
  );
}
