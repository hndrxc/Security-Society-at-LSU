// The intro script: a fixed core, two running gags, and a wildcard pool.
// Each finished step can reveal one page layer; the names match the
// data-intro-layer markers on the home page and the shared shell.
import { NAV_LINKS } from "@/components/nav/links";

const routeTable = [
  "▲ Route (app)",
  ...NAV_LINKS.map(({ href }) => `   ├ ${href}`),
  "   └ /ctf/[competitionId]",
];

export const scriptSteps = [
  {
    kind: "command",
    command: "git clone hndrxc/Security-Society-at-LSU ssl",
    output: [
      "Cloning into 'ssl'...",
      "remote: Enumerating objects, done.",
      "Receiving objects: 100%, done.",
    ],
    docked: false,
  },
  {
    kind: "command",
    command: "npm install",
    // Running gag: the install count.
    output: ["added 1,337 packages"],
    layer: "ground",
    docked: true,
  },
  {
    kind: "command",
    command: "./moonrise --color '#64FF8F'",
    output: ["✔ horizon dithered · 4px grid"],
    layer: "moon",
    docked: true,
  },
  {
    kind: "command",
    command: "ssl theme apply --ink '#00121B'",
    output: ["✔ IBM Plex Mono · Oxanium · square corners"],
    layer: "chrome",
    docked: true,
  },
  {
    kind: "command",
    command: "cat motto.txt",
    output: ["Stay curious. Stay secure."],
    layer: "headline",
    docked: true,
  },
  { kind: "wildcard", slot: 0 },
  {
    kind: "command",
    command: "./welcome.sh",
    output: ["Hello hacker! Every skill level, every major."],
    layer: "shell",
    docked: true,
  },
  {
    kind: "retry",
    // Running gag: the npm typo, then the retype.
    typo: "npm rnu build",
    error: ['Unknown command: "rnu"'],
    fixed: "npm run build",
    output: routeTable,
    layer: "actions",
    docked: true,
  },
  { kind: "wildcard", slot: 1 },
  {
    kind: "command",
    command: "npm start",
    output: ["▲ Ready on https://cyberclublsu.com"],
    layer: "footer",
    docked: true,
  },
];

// Two picks per run (one on mobile), never a repeat of the last run's picks.
export const wildcardPool = [
  {
    id: "ssh-pft",
    command: "ssh member@pft-1225",
    output: ["Welcome to PFT 1225 · Fridays 6:00 PM · pizza: not guaranteed"],
    followups: [{ command: "logout" }],
  },
  {
    id: "cat-flag",
    command: "cat flag.txt",
    output: ["cat: flag.txt: Permission denied", "hint: the real flags live in /ctf"],
  },
  {
    id: "sudo-sandwich",
    command: "sudo make me a sandwich",
    output: ["hacker is not in the sudoers file. This incident will be reported."],
  },
  {
    id: "nmap",
    command: "nmap -p 443 cyberclublsu.com",
    output: ["443/tcp open  https", "1 host up, 0 regrets"],
  },
  {
    id: "john",
    command: "john --wordlist=rockyou.txt officers.hash",
    output: ["0 password hashes cracked. we use a password manager."],
  },
  {
    id: "ron",
    command: "whoami",
    output: ["hacker (psst: hold r + o + n)"],
  },
];

export const wildcardById = new Map(wildcardPool.map((e) => [e.id, e]));
