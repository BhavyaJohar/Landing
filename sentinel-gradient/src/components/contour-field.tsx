"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const ContourCanvas = dynamic(() => import("@/components/contour-canvas"), { ssr: false, loading: () => null });

function canUseWebGL() {
  try {
    const probe = document.createElement("canvas");
    const gl = probe.getContext("webgl2", { failIfMajorPerformanceCaveat: true });
    if (!gl) return false;
    // Release the probe immediately so at most one live context exists.
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

/**
 * Mounts the WebGL contour field only on wide screens, with motion allowed,
 * real WebGL and an idle main thread. The SVG poster stays until first paint.
 */
export function ContourField({ frag }: { frag: string }) {
  const [enabled, setEnabled] = useState(false);
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    if (!mq.matches || !canUseWebGL()) return;
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setEnabled(true), { timeout: 2500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(() => setEnabled(true), 1200);
    return () => window.clearTimeout(t);
  }, []);

  const onPainted = () => {
    hostRef.current?.closest(".hero-field")?.setAttribute("data-gl", "on");
  };

  return (
    <div ref={hostRef} className="hero-field__gl">
      {enabled ? <ContourCanvas frag={frag} onPainted={onPainted} /> : null}
    </div>
  );
}
