"use client";

import { useSyncExternalStore } from "react";
import { ART } from "@/content/art";
import { ESSAYS } from "@/content/essays";
import { PROJECTS } from "@/content/projects";

export const BINS = ["projects", "art", "essays"] as const;
export type BinId = (typeof BINS)[number];

export const COUNTS: Record<BinId, number> = {
  projects: PROJECTS.length,
  art: ART.length,
  essays: ESSAYS.length,
};

export type DeskState = {
  bin: BinId;
  index: Record<BinId, number>;
  // Slug of the essay open in the reader, or null.
  reading: string | null;
  // Active art board pulled up close.
  zoomed: boolean;
  // Scene has rendered its first frame with fonts loaded.
  ready: boolean;
  // The visitor has moved at least once (hides the hint).
  moved: boolean;
  // WebGL failed and the plain index is showing instead.
  fallback: boolean;
};

let state: DeskState = {
  bin: "projects",
  index: { projects: 0, art: 0, essays: 0 },
  reading: null,
  zoomed: false,
  ready: false,
  moved: false,
  fallback: false,
};

const listeners = new Set<() => void>();

function set(patch: Partial<DeskState>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}

export function getState() {
  return state;
}

export function useDesk<T>(select: (s: DeskState) => T): T {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => select(state),
    () => select(state),
  );
}

// ---- URL hash: #projects/crontop, #art/3, #essays/losing-the-craft ----

function slugAt(bin: BinId, i: number): string {
  if (bin === "projects") return PROJECTS[i].slug;
  if (bin === "essays") return ESSAYS[i].slug;
  return String(i + 1);
}

function indexOf(bin: BinId, slug: string): number {
  if (bin === "projects") return PROJECTS.findIndex((p) => p.slug === slug);
  if (bin === "essays") return ESSAYS.findIndex((e) => e.slug === slug);
  const n = Number(slug) - 1;
  return Number.isInteger(n) && n >= 0 && n < ART.length ? n : -1;
}

function hashFor(s: DeskState) {
  return `#${s.bin}/${slugAt(s.bin, s.index[s.bin])}`;
}

// Bin changes and opening the reader push a history entry so Back undoes them;
// stepping through items only replaces it, so Back doesn't replay every scroll.
function writeHash(push: boolean) {
  const hash = hashFor(state);
  if (location.hash === hash) return;
  if (push) history.pushState(null, "", hash);
  else history.replaceState(null, "", hash);
}

export function readHash() {
  const [bin, slug] = location.hash.slice(1).split("/");
  if (!BINS.includes(bin as BinId)) return;
  const b = bin as BinId;
  const i = slug ? indexOf(b, decodeURIComponent(slug)) : -1;
  set({
    bin: b,
    index: i >= 0 ? { ...state.index, [b]: i } : state.index,
    reading: null,
    zoomed: false,
  });
}

// ---- actions ----

export function step(dir: 1 | -1) {
  if (state.reading) return;
  const n = COUNTS[state.bin];
  const i = Math.min(n - 1, Math.max(0, state.index[state.bin] + dir));
  if (i === state.index[state.bin]) return;
  set({ index: { ...state.index, [state.bin]: i }, zoomed: false, moved: true });
  writeHash(false);
}

export function openBin(bin: BinId) {
  if (state.reading || bin === state.bin) return;
  set({ bin, zoomed: false, moved: true });
  writeHash(true);
}

export function stepBin(dir: 1 | -1) {
  const i = BINS.indexOf(state.bin) + dir;
  if (i >= 0 && i < BINS.length) openBin(BINS[i]);
}

export function select(bin: BinId, i: number) {
  if (bin !== state.bin) return openBin(bin);
  if (i === state.index[bin]) return;
  set({ index: { ...state.index, [bin]: i }, zoomed: false, moved: true });
  writeHash(false);
}

export function openReader(slug: string) {
  set({ reading: slug });
}

export function closeReader() {
  set({ reading: null });
}

export function toggleZoom() {
  set({ zoomed: !state.zoomed });
}

export function setFallback() {
  set({ fallback: true, ready: true });
}

export function setReady() {
  if (!state.ready) set({ ready: true });
}
