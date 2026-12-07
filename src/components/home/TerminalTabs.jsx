"use client";
import { useId, useState } from "react";

// Tabbed prompt block: pick a tab, read the line.
export default function TerminalTabs({ tabs }) {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const tab = tabs[active];

  return (
    <div className="lab-term">
      <div className="lab-term-tabs">
        <div role="tablist" aria-label="Get started">
          {tabs.map((t, i) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`${baseId}-tab-${i}`}
              aria-selected={i === active}
              aria-controls={`${baseId}-panel`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                const next =
                  (active + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) %
                  tabs.length;
                setActive(next);
                document.getElementById(`${baseId}-tab-${next}`)?.focus();
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
        <span className="lab-term-note">{tab.note}</span>
      </div>
      <div
        className="lab-term-line"
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${active}`}
      >
        <span className="lab-term-prompt" aria-hidden="true">
          $
        </span>
        <code key={tab.id}>
          <span className="lab-term-typed">{tab.command}</span>
          <span className="lab-term-cursor" aria-hidden="true" />
        </code>
      </div>
    </div>
  );
}
