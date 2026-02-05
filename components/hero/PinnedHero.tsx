"use client";

import { useEffect, useRef } from "react";

import { ensureGsap } from "@/lib/scroll/gsap-setup";

import ScrollIndicator from "./ScrollIndicator";

export default function PinnedHero() {
  const rootRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const content = contentRef.current;
    if (!root || !content) return;

    const { gsap } = ensureGsap();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "+=500%",
          scrub: true,
          pin: true,
          anticipatePin: 1
        }
      });

      tl.to(
        content,
        {
          y: -40,
          opacity: 0.12,
          ease: "none"
        },
        0.72
      );

      tl.to(
        content.querySelectorAll("[data-hero-fade]"),
        {
          opacity: 0,
          ease: "none"
        },
        0.2
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="intro"
      data-main-section
      data-section-label="Intro"
      data-section-start="top top"
      data-section-end="+=500%"
      className="relative h-[100dvh] overflow-hidden px-6 pt-28 sm:px-10 lg:px-14"
    >
      <div
        ref={contentRef}
        className="relative mx-auto flex h-[calc(100dvh-7rem)] max-w-[1200px] flex-col justify-end pb-16"
      >
        <p
          data-hero-fade
          className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted"
        >
          Custom software solutions · Consulting services · Delivery with taste
        </p>
        <h1 className="mt-6 font-serif text-5xl font-bold leading-[0.92] tracking-tight sm:text-6xl lg:text-7xl">
          A studio for complex builds & calm launches.
        </h1>
        <p
          data-hero-fade
          className="mt-6 max-w-[60ch] font-serif text-xl leading-relaxed text-accent sm:text-2xl"
        >
          We design, engineer, and ship bespoke systems — the kind that feel
          inevitable in production and effortless in use.
        </p>

        <div data-hero-fade className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-md border border-border bg-foreground px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-background transition-colors hover:bg-accent"
          >
            Start a project
          </a>
          <a
            href="#custom-software"
            className="inline-flex items-center justify-center rounded-md border border-border bg-surface px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-foreground transition-colors hover:bg-surface-hover"
          >
            Explore services
          </a>
        </div>
      </div>

      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(1200px_circle_at_12%_18%,color-mix(in_oklab,var(--highlight)_22%,transparent),transparent_56%),radial-gradient(800px_circle_at_88%_72%,color-mix(in_oklab,var(--accent)_18%,transparent),transparent_60%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.45] [background-image:linear-gradient(to_right,color-mix(in_oklab,var(--border)_55%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--border)_55%,transparent)_1px,transparent_1px)] [background-size:72px_72px]"
      />

      <ScrollIndicator />
    </section>
  );
}

