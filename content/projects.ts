// One entry per paper in the projects bin, in display order.
// Descriptions are drafts pulled from each repo's README; rewrite freely.

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  skills: string[];
  repo: string;
  // Key into desk/artifacts/index.ts. Omit for the default paper.
  artifact?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "rubiks-bench",
    title: "Rubiks-Bench",
    tagline: "can an LLM solve a Rubik's cube?",
    description:
      "A text-based 3x3 cube simulator and a harness that hands it to an agent and counts moves. A human with some practice solves one in about a minute; the models are still being evaluated.",
    skills: ["Python", "LLM evals", "agent harnesses"],
    repo: "https://github.com/Fin-Murphy/rubiks-bench",
  },
  {
    slug: "reverb",
    title: "Reverb",
    tagline: "an AI-powered productivity application",
    description:
      "Synthesizes your inbox into a spoken briefing. Built during finals season with a small team; the interesting bits include splicing TTS audio at the byte level.",
    skills: ["iOS", "LLM APIs", "TTS", "backend"],
    repo: "https://github.com/Fin-Murphy/Reverb_Public",
  },
  {
    slug: "remarkable-sidecar",
    title: "remarkable-sidecar",
    tagline: "your reMarkable 2 as a second screen",
    description:
      "A Mac-native app that mirrors a display onto the reMarkable 2 e-ink tablet over USB or Wi-Fi, like Apple's Sidecar. Mostly used as an e-ink Claude terminal.",
    skills: ["Swift", "macOS", "screen capture"],
    repo: "https://github.com/Fin-Murphy/remarkable-sidecar",
  },
  {
    slug: "crontop",
    title: "crontop",
    tagline: "btop-style live dashboard for cron jobs",
    description:
      "Every job in your crontab on one screen: schedule in plain English, countdown to the next run, last run from the cron journal, last output, and a status so broken jobs stop hiding.",
    skills: ["Python", "TUI", "Linux"],
    repo: "https://github.com/Fin-Murphy/crontop",
  },
  {
    slug: "protocol-tracker",
    title: "Protocol Tracker",
    tagline: "dog food for Reverb",
    description:
      "Automates the timing and tracking of repeating habits and one-off tasks to cut decision fatigue. Bullet journal meets Org Mode. MVP built entirely by hand.",
    skills: ["Swift", "SwiftUI", "iOS"],
    repo: "https://github.com/Fin-Murphy/Protocol-Tracker",
  },
  {
    slug: "moo-d",
    title: "Moo'd",
    tagline: "a native Obsidian mood board",
    description:
      "An Obsidian plugin that pulls images from any folders on your machine into a Pinterest-style board inside the vault. Refresh and reshuffle at whim. Yes, the cow is hand-drawn.",
    skills: ["TypeScript", "Obsidian API"],
    repo: "https://github.com/Fin-Murphy/Moo-d-board-Obsidian-",
  },
  {
    slug: "wsb-trader",
    title: "WSB Trader",
    tagline: "probably the worst performing trading bot ever made",
    description:
      "Scrapes social and financial sources, has an LLM score ticker sentiment, and paper-trades on Alpaca like a denizen of r/WallStreetBets. Ships with a live dashboard. Paper only, enforced in code.",
    skills: ["Python", "LLM APIs", "Alpaca", "scraping"],
    repo: "https://github.com/Fin-Murphy/wsb-trader",
  },
  {
    slug: "bug-zapper",
    title: "Bug Zapper",
    tagline: "delete annoying page elements",
    description:
      "A Chrome extension: hit the hotkey, click the element, gone. For the little things that slip past an ad blocker.",
    skills: ["JavaScript", "Chrome extensions"],
    repo: "https://github.com/Fin-Murphy/Bug-Zapper",
  },
  {
    slug: "antilikinator",
    title: "Antilikinator",
    tagline: "hides Instagram posts you already liked",
    description:
      "A Chrome extension that removes already-liked posts from the Following feed on the next load, so you only see what's new.",
    skills: ["JavaScript", "Chrome extensions"],
    repo: "https://github.com/Fin-Murphy/AntiLikinator",
  },
  {
    slug: "scattercli",
    title: "ScatterCLI",
    tagline: "Obsidian Kanban from the terminal",
    description:
      "A C++ command-line tool for reading and editing Obsidian Kanban boards while programming, without switching windows.",
    skills: ["C++", "CLI", "Obsidian"],
    repo: "https://github.com/Fin-Murphy/ScatterCLI",
  },
  {
    slug: "canvproj",
    title: "canvProj",
    tagline: "Canvas assignments -> Obsidian Kanban",
    description:
      "Grabs every assignment from your starred Canvas courses and writes them out as an Obsidian Kanban board. Nothing more, nothing less.",
    skills: ["Python", "Canvas API"],
    repo: "https://github.com/Fin-Murphy/canvProj-main",
  },
  {
    slug: "portfolio",
    title: "portfolio",
    tagline: "this site! pretty cool huh?",
    description:
      "You're looking at it: one pane, a desk, three bins. Next.js, React Three Fiber and a lot of damped springs.",
    skills: ["Next.js", "React", "three.js", "TypeScript"],
    repo: "https://github.com/Fin-Murphy/portfolio_website",
  },
  {
    slug: "customite",
    title: "Customite",
    tagline: "my own orange theme for Obsidian",
    description: "A custom Obsidian theme, in orange, because everything should be.",
    skills: ["CSS"],
    repo: "https://github.com/Fin-Murphy/Customite-Theme",
  },
  {
    slug: "carrottheme",
    title: "carrotTheme",
    tagline: "orange theme for VS Code",
    description: "This package turns your VS Code into a carrot.",
    skills: ["VS Code themes"],
    repo: "https://github.com/Fin-Murphy/carrotTheme",
  },
];
