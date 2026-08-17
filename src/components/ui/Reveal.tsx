"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/** Mirrors --duration-slow (640ms) in globals.css, plus headroom for the
 *  stagger delay. Keep in sync. */
const REVEAL_DURATION_MS = 750;

function subscribeToReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * True only on a client that supports IntersectionObserver and whose user
 * has not asked for reduced motion.
 *
 * `useSyncExternalStore`'s server snapshot returns `false`, which is exactly
 * the progressive-enhancement default: SSR emits the content unhidden, and
 * animation is layered on after hydration. It also re-renders if the user
 * flips the OS motion setting mid-session.
 */
function useShouldAnimate() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    () =>
      typeof IntersectionObserver !== "undefined" &&
      !window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false
  );
}

interface RevealProps {
  children: ReactNode;
  /** Stagger in ms, applied as a CSS transition-delay. */
  delay?: number;
  /** Render as a different element (e.g. "li", "article") to keep valid HTML. */
  as?: ElementType;
  className?: string;
  /** Re-hide when scrolled back out. Off by default — replaying on every
   *  pass up and down the page is distracting rather than delightful. */
  repeat?: boolean;
}

/**
 * Fades + lifts its children into view on scroll, via IntersectionObserver.
 *
 * Progressive enhancement: the `.reveal` (hidden) class is only applied after
 * mount, so server-rendered HTML and no-JS clients show the content normally.
 * That ordering matters — putting the hidden class in the SSR output would
 * leave the whole page blank if JS never runs.
 */
export default function Reveal({
  children,
  delay = 0,
  as: Tag = "div",
  className,
  repeat = false,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [settled, setSettled] = useState(false);

  const shouldAnimate = useShouldAnimate();

  useEffect(() => {
    const node = ref.current;
    if (!node || !shouldAnimate) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (!repeat) observer.unobserve(entry.target);
        } else if (repeat) {
          setVisible(false);
        }
      },
      // `threshold: 0` rather than a fraction: a section taller than the
      // viewport can never expose a fixed fraction of itself, so a
      // fractional threshold would leave it permanently hidden on short
      // screens.
      //
      // The trigger line is set by the bottom margin alone. It sits well
      // inside the viewport (not at its edge) because firing as soon as an
      // element's top crosses the fold means the animation finishes while
      // the section is still below the fold — the motion plays, but nobody
      // sees it. Holding the trigger back to ~25% up from the bottom means
      // the reveal runs while the section is genuinely being looked at.
      // Kept at -18% rather than deeper: past roughly a quarter, short
      // viewports have to scroll uncomfortably far before anything appears.
      { threshold: 0, rootMargin: "0px 0px -18% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [repeat, shouldAnimate]);

  // Release the `will-change` promotion once the transition has finished.
  // Must outlast --duration-slow (900ms) plus this element's stagger delay,
  // or the compositor hint is dropped while the element is still moving.
  useEffect(() => {
    if (!visible || repeat) return;
    const timer = window.setTimeout(() => setSettled(true), REVEAL_DURATION_MS + delay);
    return () => window.clearTimeout(timer);
  }, [visible, repeat, delay]);

  return (
    <Tag
      ref={ref}
      className={cn(
        shouldAnimate && "reveal",
        visible && "is-visible",
        settled && "is-settled",
        className ?? undefined
      )}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
