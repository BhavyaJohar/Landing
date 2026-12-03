"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Arms the bookend draw only when motion is allowed and the band is still
 * off-screen, then marks it in view once (threshold 0.4) and disconnects.
 * Without JS, under reduced motion, or if already visible, the server-drawn
 * path simply stays fully drawn.
 */
export function BookendIsland({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || el.hasAttribute("data-inview")) return;
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    if (typeof IntersectionObserver === "undefined") return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return;

    el.setAttribute("data-armed", "");
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        el.setAttribute("data-inview", "");
        io.disconnect();
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="bookend" aria-hidden="true">
      {children}
    </div>
  );
}
