"use client";

import { useEffect, useState } from "react";

import { useScroll } from "./ScrollContext";

function IconArrowUp() {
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
      <path d="M12 19V5" />
      <path d="m5 12 7-7 7 7" />
    </svg>
  );
}

export default function BackToTop() {
  const { scrollProgress, scrollTo } = useScroll();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(scrollProgress > 0.12);
  }, [scrollProgress]);

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <button
        type="button"
        aria-label="Back to top"
        aria-hidden={!visible}
        tabIndex={visible ? 0 : -1}
        onClick={() => scrollTo(0)}
        className={[
          "pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-[color:color-mix(in_oklab,var(--background)_86%,transparent)] text-foreground shadow-sm backdrop-blur-md transition-[opacity,transform] duration-[var(--motion-md)] ease-[var(--ease-out-expo)]",
          visible
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-2 opacity-0"
        ].join(" ")}
      >
        <IconArrowUp />
      </button>
    </div>
  );
}
