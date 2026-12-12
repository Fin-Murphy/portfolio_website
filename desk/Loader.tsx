"use client";

import { useEffect, useState } from "react";
import { useDesk } from "./state";

// loader.mp4 plays over the page until the scene is ready and the video has
// played through once, then fades out. Skipped for reduced motion.
export default function Loader() {
  const ready = useDesk((s) => s.ready);
  const [played, setPlayed] = useState(false);
  const [gone, setGone] = useState(false);
  const [skip, setSkip] = useState(false);
  const [gaveUp, setGaveUp] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- browser-only check
    setSkip(matchMedia("(prefers-reduced-motion: reduce)").matches);
    // Autoplay can be blocked silently (iOS Low Power Mode), so never wait on
    // the video for longer than its own length plus a bit.
    const t = setTimeout(() => setPlayed(true), 3500);
    // And if the scene itself never comes up, show the page anyway.
    const u = setTimeout(() => setGaveUp(true), 12000);
    return () => {
      clearTimeout(t);
      clearTimeout(u);
    };
  }, []);

  const done = skip || gaveUp || (ready && played);

  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setGone(true), 600);
    return () => clearTimeout(t);
  }, [done]);

  if (gone) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-40 flex items-center justify-center bg-background transition-opacity duration-500 ${
        done ? "pointer-events-none opacity-0" : ""
      }`}
    >
      {!skip && (
        <video
          src="/loader.mp4"
          autoPlay
          muted
          playsInline
          // Keep looping if the scene is still loading after the first pass.
          loop={played}
          onEnded={(e) => {
            setPlayed(true);
            e.currentTarget.play();
          }}
          // If autoplay is blocked, don't hold the page hostage.
          onError={() => setPlayed(true)}
          className="size-40 sm:size-56"
        />
      )}
    </div>
  );
}
