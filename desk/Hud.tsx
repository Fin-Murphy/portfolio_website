"use client";

import { ART } from "@/content/art";
import { ESSAYS } from "@/content/essays";
import { PROJECTS } from "@/content/projects";
import { BINS, COUNTS, openBin, openReader, step, useDesk, type BinId } from "./state";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function Current({ bin, i }: { bin: BinId; i: number }) {
  const link = "underline-offset-4 hover:text-orange-500 hover:underline";
  if (bin === "projects") {
    const p = PROJECTS[i];
    return (
      <>
        <span className="truncate">{p.title}</span>
        <a href={p.repo} target="_blank" rel="noreferrer" className={`shrink-0 ${link}`}>
          {"> repo"}
        </a>
      </>
    );
  }
  if (bin === "essays") {
    const e = ESSAYS[i];
    return (
      <>
        <span className="truncate">{e.title}</span>
        <button type="button" onClick={() => openReader(e.slug)} className={`shrink-0 cursor-pointer ${link}`}>
          {"> read"}
        </button>
      </>
    );
  }
  return (
    <a href={ART[i].full} target="_blank" rel="noreferrer" className={`shrink-0 ${link}`}>
      {"> full size"}
    </a>
  );
}

export default function Hud() {
  const bin = useDesk((s) => s.bin);
  const i = useDesk((s) => s.index[s.bin]);
  const moved = useDesk((s) => s.moved);
  const fallback = useDesk((s) => s.fallback);

  if (fallback) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-10 px-4 pb-4 text-sm sm:px-8 sm:pb-6 sm:text-base">
      <div className="pointer-events-auto mx-auto flex max-w-3xl flex-col gap-3 bg-white/70 px-4 py-3 dark:bg-background/70">
        <div className="flex items-center gap-3">
          <Current bin={bin} i={i} />
          <span className="ml-auto flex shrink-0 items-center gap-2 tabular-nums opacity-70">
            <button
              type="button"
              aria-label="Previous"
              onClick={() => step(-1)}
              disabled={i === 0}
              className="cursor-pointer px-1 hover:text-orange-500 disabled:cursor-default disabled:opacity-30"
            >
              ↑
            </button>
            {pad(i + 1)} / {pad(COUNTS[bin])}
            <button
              type="button"
              aria-label="Next"
              onClick={() => step(1)}
              disabled={i === COUNTS[bin] - 1}
              className="cursor-pointer px-1 hover:text-orange-500 disabled:cursor-default disabled:opacity-30"
            >
              ↓
            </button>
          </span>
        </div>
        <nav className="flex items-center gap-1 sm:gap-5" aria-label="Bins">
          {BINS.map((b, n) => (
            <button
              key={b}
              type="button"
              onClick={() => openBin(b)}
              aria-current={b === bin}
              className={`flex-1 cursor-pointer py-2 underline-offset-4 hover:underline sm:flex-none sm:py-0 ${
                b === bin ? "text-orange-500" : "hover:text-orange-500"
              }`}
            >
              <span className="hidden opacity-50 desktop:inline">{n + 1} </span>
              {b}
            </button>
          ))}
          <span
            className={`ml-auto hidden text-xs opacity-50 transition-opacity duration-700 sm:inline ${
              moved ? "opacity-0" : ""
            }`}
          >
            <span className="desktop:hidden">swipe</span>
            <span className="hidden desktop:inline">scroll · ← →</span>
          </span>
        </nav>
      </div>
    </div>
  );
}
