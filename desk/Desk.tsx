"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { readHash, setFallback } from "./state";
import { useInput } from "./useInput";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

// Shown when WebGL can't start (unsupported, blocked, or the GPU gave up):
// the plain index, scrollable.
function NoWebGL({ children }: { children: ReactNode }) {
  useEffect(() => setFallback(), []);
  return (
    <div className="h-full overflow-y-auto" style={{ touchAction: "auto" }}>
      {children}
    </div>
  );
}

// react-three-fiber rethrows renderer errors to the nearest boundary.
class SceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <NoWebGL>{this.props.fallback}</NoWebGL> : this.props.children;
  }
}

// The 3D desk, or `fallback` (the plain index) when WebGL is missing.
export default function Desk({ fallback }: { fallback: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useInput(ref);

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- browser-only check
    setReducedMotion(media.matches);
    const onMotion = () => setReducedMotion(media.matches);
    media.addEventListener("change", onMotion);

    readHash();
    window.addEventListener("popstate", readHash);
    return () => {
      media.removeEventListener("change", onMotion);
      window.removeEventListener("popstate", readHash);
    };
  }, []);

  return (
    <div ref={ref} className="fixed inset-0" style={{ touchAction: "none" }}>
      <SceneBoundary fallback={fallback}>
        <Scene reducedMotion={reducedMotion} />
      </SceneBoundary>
    </div>
  );
}
