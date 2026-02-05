"use client";

import { usePathname } from "next/navigation";

import SegmentedNav from "@/components/layout/SegmentedNav";
import AudioToggle from "@/components/ui/AudioToggle";
import ThemeToggle from "@/components/ui/ThemeToggle";
import TransitionLink from "@/components/ui/TransitionLink";

const navItems = [
  { href: "/", label: "Services" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="fixed left-4 right-4 top-4 z-50 pointer-events-none sm:left-6 sm:right-6">
      <div className="pointer-events-auto mx-auto flex max-w-[1200px] items-center justify-between gap-3 rounded-xl border border-border bg-[color:color-mix(in_oklab,var(--background)_86%,transparent)] px-4 py-3 shadow-sm backdrop-blur-md">
        <TransitionLink
          href="/"
          aria-label="c.studio home"
          className="group flex items-baseline gap-2"
        >
          <span className="font-serif text-lg font-bold tracking-tight">
            c.studio
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-muted transition-colors group-hover:text-accent sm:inline">
            custom software
          </span>
        </TransitionLink>

        <div className="hidden md:block">
          <SegmentedNav items={navItems} activeHref={pathname || "/"} />
        </div>

        <div className="flex items-center gap-2">
          <div className="md:hidden">
            <SegmentedNav
              items={navItems}
              activeHref={pathname || "/"}
              compact
            />
          </div>
          <AudioToggle />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
