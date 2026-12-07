"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  clearIntroReplayToken,
  consumeIntroReplayToken,
  getLastWildcards,
  INTRO_HYDRATED_EVENT,
  INTRO_PENDING_MARK,
  INTRO_REPLAY_EVENT,
  INTRO_SKIP_FADE,
  isMobileViewport,
  setLastWildcards,
  setSeen,
  shouldAutoplay,
} from "./storage";

const ROUTE_FADE = 200;
const LOAD_DEADLINE = 5_000;
const ALL_LAYERS = "ground moon chrome headline shell actions footer";

function focusBody() {
  const body = document.body;
  body.setAttribute("tabindex", "-1");
  body.focus({ preventScroll: true });
  body.removeAttribute("tabindex");
}

// Drives the intro on "/": first-visit autoplay, skip (button, Esc, Enter,
// Space, or any click), and replay requests from the moon. State lives on
// <html> as data-intro (pending | running | skipping | live) and
// data-intro-reached (layers revealed so far); intro.css keys off both.
export function useIntro({ skipRef, liveRegionRef, loadScene }) {
  const pathname = usePathname();
  const [status, setStatus] = useState("idle");
  const [current, setCurrent] = useState(null);
  const skipRun = useRef(null);
  const visit = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (visit.current?.path !== pathname) {
      const initial = visit.current === null;
      visit.current = {
        path: pathname,
        initial,
        autoplay: initial
          ? root.dataset.intro === "pending"
          : shouldAutoplay(pathname),
      };
    }
    const entry = visit.current;
    if (pathname !== "/") {
      if (!entry.initial) clearIntroReplayToken();
      delete root.dataset.introPlayed;
      return;
    }

    let active = null;
    let timer;
    const locked = [];
    const region = liveRegionRef.current;

    function later(fn, ms) {
      window.clearTimeout(timer);
      timer = window.setTimeout(fn, ms);
    }

    function clearAttributes() {
      delete root.dataset.intro;
      delete root.dataset.introReached;
    }

    function release() {
      window.clearTimeout(timer);
      active = null;
      document.removeEventListener("keydown", keydown, true);
      document.removeEventListener("click", click, true);
      for (const el of locked) el.inert = false;
      locked.length = 0;
      if (region) region.textContent = "";
      setCurrent(null);
      setStatus("idle");
      focusBody();
    }

    function skip() {
      if (!active) return;
      setSeen();
      root.dataset.introReached = ALL_LAYERS;
      root.dataset.intro = "skipping";
      release();
      later(clearAttributes, INTRO_SKIP_FADE);
    }

    function keydown(event) {
      if (
        event.key !== "Escape" &&
        event.key !== "Enter" &&
        event.key !== " " &&
        event.key !== "Spacebar" &&
        event.code !== "Space"
      )
        return;
      event.preventDefault();
      event.stopPropagation();
      skip();
    }

    function click(event) {
      if (!event.isTrusted) return;
      event.preventDefault();
      event.stopPropagation();
      skip();
    }

    function start(replay, delay, boot = false) {
      if (active || root.dataset.intro === "skipping") return;
      if (replay) window.scrollTo({ top: 0, behavior: "instant" });

      const attempt = Symbol();
      active = attempt;
      const earliest = performance.now() + delay;
      root.dataset.introReached = "";
      root.dataset.intro = "pending";
      // Keeps the page's own entrance animations from replaying at teardown.
      root.dataset.introPlayed = "";
      for (const el of root.querySelectorAll("[data-intro-surface]")) {
        if (!el.inert) {
          el.inert = true;
          locked.push(el);
        }
      }
      document.addEventListener("keydown", keydown, true);
      document.addEventListener("click", click, true);
      skipRef.current?.focus({ preventScroll: true });

      function unavailable() {
        if (active !== attempt) return;
        clearAttributes();
        release();
      }

      later(unavailable, LOAD_DEADLINE);
      Promise.all([import("./timeline"), loadScene()]).then(([timeline]) => {
        if (active !== attempt) return;
        later(() => {
          if (active !== attempt) return;
          const mobile = isMobileViewport();
          const wildcards = timeline.selectWildcards(getLastWildcards(), mobile);
          const events = timeline.buildIntroTimeline({ wildcards, mobile });
          setLastWildcards(wildcards);

          // Time the boot cursor was already on screen counts toward the
          // first event.
          const now = performance.now();
          const mark = boot
            ? performance.getEntriesByName(INTRO_PENDING_MARK)[0]
            : undefined;
          const startAt = mark ? Math.max(mark.startTime, now - events[0].at) : now;
          let index = 0;
          root.dataset.intro = "running";
          setStatus("running");
          if (region) region.textContent = "Intro playing. Press Escape to skip.";

          function tick() {
            const elapsed = performance.now() - startAt;
            let scene;
            while (index < events.length && events[index].at <= elapsed) {
              const event = events[index++];
              if (event.type === "finish") {
                setSeen();
                root.dataset.intro = "live";
                delete root.dataset.introReached;
                release();
                return;
              }
              if (event.type === "reveal") {
                const reached = root.dataset.introReached;
                root.dataset.introReached = reached
                  ? `${reached} ${event.layer}`
                  : event.layer;
              } else {
                scene = event;
              }
            }
            if (scene) setCurrent(scene);
            later(tick, Math.max(0, startAt + events[index].at - performance.now()));
          }

          tick();
        }, Math.max(0, earliest - performance.now()));
      }, unavailable);
    }

    function replay() {
      start(true, 0);
    }

    skipRun.current = skip;
    window.addEventListener(INTRO_REPLAY_EVENT, replay);
    const replayRequested = consumeIntroReplayToken();
    if (replayRequested || entry.autoplay) {
      start(
        replayRequested,
        entry.initial ? 0 : ROUTE_FADE,
        entry.initial && !replayRequested,
      );
    }
    // The controller is live: hand off from the boot script's skip capture.
    window.dispatchEvent(new Event(INTRO_HYDRATED_EVENT));

    return () => {
      window.removeEventListener(INTRO_REPLAY_EVENT, replay);
      window.clearTimeout(timer);
      skipRun.current = null;
      if (active) {
        clearAttributes();
        release();
      } else if (
        root.dataset.intro === "live" ||
        root.dataset.intro === "skipping"
      ) {
        clearAttributes();
      }
    };
  }, [pathname, skipRef, liveRegionRef, loadScene]);

  const skip = useCallback(() => {
    skipRun.current?.();
  }, []);

  return { status, current, skip };
}
