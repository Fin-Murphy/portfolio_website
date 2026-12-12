"use client";

import { useEffect, useRef } from "react";
import { ESSAYS } from "@/content/essays";
import { closeReader, useDesk } from "./state";

// Full essay over the desk. Esc, the close button or a click outside closes it.
export default function Reader() {
  const slug = useDesk((s) => s.reading);
  const close = useRef<HTMLButtonElement>(null);
  const essay = ESSAYS.find((e) => e.slug === slug);

  useEffect(() => {
    if (essay) close.current?.focus();
  }, [essay]);

  if (!essay) return null;

  return (
    <div
      className="fixed inset-0 z-30 flex justify-center overflow-y-auto bg-black/40 px-4 py-10 backdrop-blur-sm"
      onClick={closeReader}
      // Scrolling the essay must not step the desk underneath.
      onWheel={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
    >
      <article
        role="dialog"
        aria-modal="true"
        aria-labelledby="reader-title"
        onClick={(e) => e.stopPropagation()}
        className="h-fit max-w-3xl space-y-6 bg-white px-6 py-6 text-base leading-relaxed text-black shadow-lg sm:text-lg dark:bg-zinc-950 dark:text-white"
      >
        <header className="flex items-start gap-4 border-b border-black/20 pb-4 dark:border-white/20">
          <div className="space-y-2">
            <h1 id="reader-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {essay.title}
            </h1>
            <p className="text-sm opacity-60 sm:text-base">By Finnian Murphy · {essay.date}</p>
          </div>
          <button
            ref={close}
            type="button"
            onClick={closeReader}
            className="ml-auto cursor-pointer underline-offset-4 hover:text-orange-500 hover:underline"
          >
            close
          </button>
        </header>
        {essay.blocks.map((b, i) =>
          b.kind === "h" ? (
            <h2 key={i} className="pt-2 text-xl font-semibold">
              {b.text}
            </h2>
          ) : (
            <p key={i}>{b.text}</p>
          ),
        )}
      </article>
    </div>
  );
}
