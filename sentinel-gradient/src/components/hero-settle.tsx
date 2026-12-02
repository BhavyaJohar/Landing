"use client";

import { useEffect, useRef } from "react";

const SETTLE_FALLBACK_MS = 2200;

/**
 * Marks the home hero as settled (data-settled="true") once its last entrance
 * (.hero-home__strip, ending at 1900ms) finishes, with a timeout fallback.
 * Under reduced motion it settles immediately. CSS and the canvas key off it.
 */
export function HeroSettle() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = ref.current?.closest<HTMLElement>(".hero-home");
    if (!section) return;
    if (section.dataset.settled === "true") return;

    const listeners = new AbortController();
    let timer = 0;
    const settle = () => {
      window.clearTimeout(timer);
      listeners.abort();
      section.setAttribute("data-settled", "true");
    };

    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      settle();
      return;
    }

    const strip = section.querySelector<HTMLElement>(".hero-home__strip");
    strip?.addEventListener(
      "animationend",
      (e) => {
        if (e.target === strip) settle();
      },
      { signal: listeners.signal },
    );
    timer = window.setTimeout(settle, SETTLE_FALLBACK_MS);
    return () => {
      window.clearTimeout(timer);
      listeners.abort();
    };
  }, []);

  return <span ref={ref} hidden />;
}
