"use client";

import { useGesture } from "@use-gesture/react";
import { useEffect, type RefObject } from "react";
import { closeReader, getState, openBin, step, stepBin, BINS } from "./state";

// One step per gesture: a trackpad fling fires dozens of wheel events, so only
// the first event of a gesture counts, and a short lock covers momentum tails.
const LOCK_MS = 450;
let lockedUntil = 0;

function tryStep(fn: () => void) {
  const now = performance.now();
  if (now < lockedUntil) return;
  lockedUntil = now + LOCK_MS;
  fn();
}

export function useInput(target: RefObject<HTMLElement | null>) {
  useGesture(
    {
      onWheel: ({ first, delta: [dx, dy], event }) => {
        event.preventDefault();
        if (!first) return;
        if (Math.abs(dy) >= Math.abs(dx)) tryStep(() => step(dy > 0 ? 1 : -1));
        else tryStep(() => stepBin(dx > 0 ? 1 : -1));
      },
      onDragEnd: ({ movement: [mx, my], event }) => {
        // Mouse drags are left for clicking; swipes are touch and pen.
        if ("pointerType" in event && event.pointerType === "mouse") return;
        if (Math.max(Math.abs(mx), Math.abs(my)) < 40) return;
        if (Math.abs(my) >= Math.abs(mx)) tryStep(() => step(my < 0 ? 1 : -1));
        else tryStep(() => stepBin(mx < 0 ? 1 : -1));
      },
    },
    { target, wheel: { eventOptions: { passive: false } }, drag: { filterTaps: true } },
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (getState().reading) {
        if (e.key === "Escape") closeReader();
        return;
      }
      const k = e.key;
      if (k === "ArrowDown" || k === "j") step(1);
      else if (k === "ArrowUp" || k === "k") step(-1);
      else if (k === "ArrowRight") stepBin(1);
      else if (k === "ArrowLeft") stepBin(-1);
      else if (k === "1" || k === "2" || k === "3") openBin(BINS[Number(k) - 1]);
      else return;
      e.preventDefault();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
}
