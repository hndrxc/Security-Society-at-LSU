// Intro timeline builder. Pure: flattens the script into a sorted list of
// timed events. Every random sample (typing jitter, pauses, output bursts,
// gaps) is drawn up front and one typing rate is solved so the terminal part
// lands on a fixed target, then the whole run plays at 2x.
import { scriptSteps, wildcardById, wildcardPool } from "./script";

export function selectWildcards(previous, mobile, random = Math.random) {
  const excluded = new Set(previous.filter((id) => wildcardById.has(id)));
  const bag = wildcardPool.filter((e) => !excluded.has(e.id)).map((e) => e.id);
  const count = mobile ? 1 : 2;
  const picks = [];
  while (picks.length < count && bag.length > 0) {
    const index = Math.min(bag.length - 1, Math.floor(random() * bag.length));
    picks.push(bag.splice(index, 1)[0]);
  }
  return picks;
}

const INITIAL_BLANK = 1_000; // cursor blinks alone first
const READY_HOLD = 420;
const RATE_MIN = 30; // ms per character
const RATE_MAX = 45;
const SPEED = 2;

const DESKTOP = {
  gap: [170, 240],
  pause: [150, 250],
  wildcardPause: [120, 200],
  burst: [65, 85],
  jitter: [0.96, 1.04],
  target: 14_400,
};

const MOBILE = {
  gap: [210, 280],
  pause: [150, 250],
  wildcardPause: [120, 200],
  burst: [72, 90],
  jitter: [0.96, 1.04],
  target: 14_000,
};

function planSteps(wildcards, mobile, rnd, timings) {
  const steps = scriptSteps.filter(
    (s) => !(s.kind === "wildcard" && s.slot === 1 && mobile),
  );
  const ids = [...wildcards];
  let cursor = 0;
  const takeWildcard = (slot) => {
    const entry = wildcardById.get(ids[cursor]);
    if (entry) {
      cursor++;
      return entry;
    }
    return wildcardPool[slot];
  };
  const between = ([min, max]) => min + rnd() * (max - min);

  return steps.map((step, i) => {
    const wildcard = step.kind === "wildcard";
    const gap = i === 0 || wildcard ? 0 : between(timings.gap);
    let frames;
    if (wildcard) {
      const entry = takeWildcard(step.slot);
      frames = [
        { command: entry.command, output: entry.output },
        ...(entry.followups ?? []).map((f) => ({
          command: f.command,
          output: f.output ?? [],
        })),
      ];
    } else if (step.kind === "retry") {
      frames = [
        { command: step.typo, output: step.error },
        { command: step.fixed, output: step.output },
      ];
    } else {
      frames = [{ command: step.command, output: step.output }];
    }
    const pauseBand = wildcard ? timings.wildcardPause : timings.pause;
    return {
      gap,
      layer: wildcard ? undefined : step.layer,
      docked: wildcard ? true : step.docked,
      frames: frames.map((frame) => ({
        ...frame,
        charWeights: Array.from(frame.command, () => between(timings.jitter)),
        pause: between(pauseBand),
        burstPerLine: between(timings.burst),
      })),
    };
  });
}

// The welcome: hellos swap in place, settle into "hello.", the >SSL mark
// draws itself, then splits open onto the page.
function welcomeEvents(start) {
  return [
    { at: start, type: "welcome", phase: "bash" },
    { at: start + 250, type: "welcome", phase: "c" },
    { at: start + 500, type: "welcome", phase: "asm" },
    { at: start + 750, type: "welcome", phase: "python" },
    { at: start + 1000, type: "welcome", phase: "hello" },
    { at: start + 1600, type: "welcome", phase: "draw" },
    { at: start + 2700, type: "welcome", phase: "split" },
    { at: start + 3800, type: "finish" },
  ];
}

function emit(plans, rate, target) {
  const events = [];
  let t = INITIAL_BLANK;
  let docked = false;
  const history = [];
  for (const plan of plans) {
    t += plan.gap;
    for (const frame of plan.frames) {
      const scrollback = [...history];
      for (let k = 1; k <= frame.command.length; k++) {
        events.push({
          at: t,
          type: "terminal",
          command: frame.command.slice(0, k),
          output: [],
          docked,
          history: scrollback,
        });
        t += Math.min(RATE_MAX, Math.max(RATE_MIN, frame.charWeights[k - 1] * rate));
      }
      t += frame.pause;
      for (let n = 1; n <= frame.output.length; n++) {
        events.push({
          at: t,
          type: "terminal",
          command: frame.command,
          output: frame.output.slice(0, n),
          docked,
          history: scrollback,
        });
        t += frame.burstPerLine;
      }
      history.push({ command: frame.command, output: frame.output });
    }
    if (!docked && plan.docked) {
      docked = true;
      const { command, output } = history[history.length - 1];
      events.push({
        at: t,
        type: "terminal",
        command,
        output,
        docked,
        history: history.slice(0, -1),
      });
    }
    if (plan.layer) events.push({ at: t, type: "reveal", layer: plan.layer });
  }
  events.push(...welcomeEvents(Math.max(t + READY_HOLD, target)));
  return events;
}

export function buildIntroTimeline({ wildcards, mobile, random = Math.random }) {
  const timings = mobile ? MOBILE : DESKTOP;
  const plans = planSteps(wildcards, mobile, random, timings);
  const fixed =
    INITIAL_BLANK +
    READY_HOLD +
    plans.reduce(
      (sum, p) =>
        sum +
        p.gap +
        p.frames.reduce((s, f) => s + f.pause + f.output.length * f.burstPerLine, 0),
      0,
    );
  const weight = plans.reduce(
    (sum, p) =>
      sum + p.frames.reduce((s, f) => s + f.charWeights.reduce((w, x) => w + x, 0), 0),
    0,
  );
  const solved = weight > 0 ? (timings.target - fixed) / weight : RATE_MIN;
  const rate = Math.min(RATE_MAX, Math.max(RATE_MIN, solved));
  const events = emit(plans, rate, timings.target);
  for (const event of events) event.at /= SPEED;
  return events;
}
