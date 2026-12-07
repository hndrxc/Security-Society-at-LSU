"use client";

import Terminal from "./Terminal";
import Welcome from "./Welcome";

// Renders the scene for the current timeline event. Owns no state and takes
// no input: the host's hit area handles every click.
export default function IntroOverlay({ current }) {
  if (!current) return null;
  if (current.type === "terminal") {
    return (
      <Terminal
        command={current.command}
        output={current.output}
        docked={current.docked}
        history={current.history}
      />
    );
  }
  if (current.type === "welcome") return <Welcome phase={current.phase} />;
  return null;
}
