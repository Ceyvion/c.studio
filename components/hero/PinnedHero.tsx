"use client";

import { useEffect, useRef } from "react";

import TransitionLink from "@/components/ui/TransitionLink";
import { ensureGsap } from "@/lib/scroll/gsap-setup";

import ScrollIndicator from "./ScrollIndicator";

function reduceMotionEnabled() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function PinnedHero() {
  const rootRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const content = contentRef.current;
    if (!root || !content) return;

    if (reduceMotionEnabled()) {
      return;
    }

    const { gsap } = ensureGsap();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "+=420%",
          scrub: true,
          pin: true,
          anticipatePin: 1
        }
      });

      tl.to(
        content,
        {
          y: -32,
          opacity: 0.24,
          ease: "none"
        },
        0.74
      );

      tl.to(
        content.querySelectorAll("[data-hero-fade]"),
        {
          opacity: 0,
          ease: "none"
        },
        0.3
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
      data-section-end="+=420%"
      className="relative h-[100dvh] overflow-hidden px-6 pt-28 sm:px-10 lg:px-14"
    >
      <div
        ref={contentRef}
        className="relative mx-auto flex h-[calc(100dvh-7rem)] max-w-[1200px] flex-col justify-end pb-16"
      >
        <p
          data-hero-fade
          className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent"
        >
          Strategy, software, and product delivery for high-stakes builds
        </p>

        <h1
          data-reveal
          className="mt-6 max-w-[14ch] font-serif text-[clamp(2.75rem,6vw,4.5rem)] font-bold leading-[0.9] tracking-tight text-balance"
        >
          A living studio for complex builds and calm launches.
        </h1>

        <p
          data-hero-fade
          className="mt-6 max-w-[62ch] text-[clamp(1.125rem,2vw,1.375rem)] leading-relaxed text-foreground/85 text-pretty"
        >
          We design, engineer, and ship bespoke systems with measurable outcomes,
          clear trade-offs, and interfaces that keep attention where it matters.
        </p>

        <div
          data-hero-fade
          className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <TransitionLink
            href="/contact"
            className="ui-button ui-button-primary inline-flex items-center justify-center rounded-md px-6 py-3 font-mono text-xs uppercase tracking-[0.16em]"
          >
            Start a project
          </TransitionLink>
          <a
            href="#services-map"
            className="ui-button ui-button-ghost inline-flex items-center justify-center rounded-md px-6 py-3 font-mono text-xs uppercase tracking-[0.16em]"
          >
            Explore services
          </a>
        </div>

        <div data-hero-fade className="mt-8 grid max-w-[720px] gap-3 sm:grid-cols-3">
          {[
            { label: "Delivery cadence", value: "Weekly shipping rhythm" },
            { label: "Scope control", value: "Tight loops, no theater" },
            { label: "Focus", value: "Product + platform quality" }
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-border bg-[color:color-mix(in_oklab,var(--surface)_84%,transparent)] px-4 py-3"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                {item.label}
              </p>
              <p className="mt-2 font-serif text-base font-semibold tracking-tight text-foreground">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(1200px_circle_at_16%_18%,color-mix(in_oklab,var(--highlight)_26%,transparent),transparent_58%),radial-gradient(900px_circle_at_86%_70%,color-mix(in_oklab,var(--accent)_24%,transparent),transparent_62%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.42] [background-image:linear-gradient(to_right,color-mix(in_oklab,var(--border)_55%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--border)_55%,transparent)_1px,transparent_1px)] [background-size:80px_80px]"
      />

      <ScrollIndicator />
    </section>
  );
}
