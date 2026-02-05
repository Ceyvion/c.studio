"use client";

import { useEffect, useRef, useState } from "react";

function IconSound({ playing }: { playing: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M11 5 6.2 9H3v6h3.2L11 19V5Z" />
      {playing ? (
        <>
          <path d="M15.5 8.5a4 4 0 0 1 0 7" />
          <path d="M18.3 6.2a7 7 0 0 1 0 11.6" />
        </>
      ) : (
        <path d="M21 9 15 15" />
      )}
    </svg>
  );
}

export default function AudioToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(true);

  useEffect(() => {
    audioRef.current = new Audio("/audio/site-theme.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.18;

    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, []);

  async function toggle() {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (enabled) {
        audio.pause();
        setEnabled(false);
        return;
      }

      await audio.play();
      setEnabled(true);
    } catch {
      setReady(false);
      setEnabled(false);
    }
  }

  return (
    <button
      type="button"
      aria-label={enabled ? "Disable site audio" : "Enable site audio"}
      onClick={toggle}
      disabled={!ready}
      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface text-foreground transition-colors hover:bg-surface-hover disabled:opacity-50 disabled:hover:bg-surface"
    >
      <span className="sr-only">Audio</span>
      <IconSound playing={enabled} />
    </button>
  );
}
