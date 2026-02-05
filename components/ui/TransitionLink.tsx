"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

import { MOTION_TOKENS, type TransitionVariant } from "@/lib/motion/tokens";
import { ensureGsap } from "@/lib/scroll/gsap-setup";

type LinkProps = React.ComponentProps<typeof Link> & {
  transitionVariant?: TransitionVariant;
};

const EXTERNAL_PATTERN = /^(https?:|mailto:|tel:)/;

function hrefToString(href: LinkProps["href"]) {
  if (typeof href === "string") return href;

  const pathname = href.pathname ?? "";
  const searchParams =
    href.query && typeof href.query === "object"
      ? `?${new URLSearchParams(
          Object.entries(href.query).map(([key, value]) => [key, String(value)])
        ).toString()}`
      : "";
  const hash = href.hash ?? "";

  return `${pathname}${searchParams}${hash}`;
}

function supportsReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function TransitionLink({
  href,
  onClick,
  target,
  scroll = true,
  transitionVariant = "default",
  ...props
}: LinkProps) {
  const router = useRouter();
  const pathname = usePathname();
  const navigatingRef = useRef(false);

  useEffect(() => {
    navigatingRef.current = false;
  }, [pathname]);

  return (
    <Link
      href={href}
      target={target}
      scroll={scroll}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;

        const isModified =
          event.metaKey || event.altKey || event.ctrlKey || event.shiftKey;
        if (isModified || event.button !== 0 || target === "_blank") return;

        const nextHref = hrefToString(href);
        const isExternal = EXTERNAL_PATTERN.test(nextHref);
        const isHashOnly = nextHref.startsWith("#");
        const isSameRoute = nextHref === pathname;

        if (isExternal || isHashOnly || isSameRoute) return;

        event.preventDefault();

        if (supportsReducedMotion()) {
          router.push(nextHref, { scroll });
          return;
        }

        const shell = document.querySelector<HTMLElement>(
          '[data-route-shell="true"]'
        );

        if (!shell || navigatingRef.current) {
          router.push(nextHref, { scroll });
          return;
        }

        navigatingRef.current = true;
        const { gsap } = ensureGsap();

        gsap.killTweensOf(shell);
        gsap.to(shell, {
          opacity: 0,
          y: 10,
          duration:
            transitionVariant === "gentle"
              ? MOTION_TOKENS.durations.md
              : MOTION_TOKENS.durations.sm,
          ease: MOTION_TOKENS.easing.standard,
          onComplete: () => {
            router.push(nextHref, { scroll });
          }
        });
      }}
      {...props}
    />
  );
}
