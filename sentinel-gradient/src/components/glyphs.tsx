import type { ReactNode } from "react";
import { glyphContours } from "@/lib/contours";

const paths: Record<string, ReactNode> = {
  vision: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M6 15c2-3 4-5 6-5s4 2 6 5" />
      <path d="M9 15c1-1.4 2-2 3-2s2 .6 3 2" />
    </>
  ),
  predictive: (
    <>
      <path d="M3 20h18" />
      <path d="M4 16l5-5 4 3 7-8" />
      <path d="M16 6h4v4" />
    </>
  ),
  automation: (
    <>
      <path d="M5 9a7 7 0 0 1 12.5-3" />
      <path d="M18 3v3.5h-3.5" />
      <path d="M19 15a7 7 0 0 1-12.5 3" />
      <path d="M6 21v-3.5h3.5" />
    </>
  ),
  decision: (
    <>
      <path d="M12 3v6" />
      <path d="M12 9l-6 6v6" />
      <path d="M12 9l6 6v6" />
      <circle cx="12" cy="9" r="1.5" />
    </>
  ),
  research: (
    <>
      <path d="M4 18c3-1 4-4 8-4s5 3 8 4" />
      <path d="M6 13c2-1 3-3 6-3s4 2 6 3" />
      <path d="M9 8c1-.6 1.6-2 3-2s2 1.4 3 2" />
    </>
  ),
  development: (
    <>
      <path d="M8 7l-5 5 5 5" />
      <path d="M16 7l5 5-5 5" />
      <path d="M13.5 5l-3 14" />
    </>
  ),
  consulting: (
    <>
      <path d="M4 5h11v8H8l-4 3z" />
      <path d="M15 9h5v8l-3-2h-6v-2" />
    </>
  ),
};

export function LineGlyph({ name, size = 24 }: { name: keyof typeof paths | string; size?: number }) {
  return (
    <svg
      className="line-glyph"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}

/** A small static contour landscape on a 200 x 200 plate. */
export function ContourGlyph({ name, className }: { name: string; className?: string }) {
  const c = glyphContours(name);
  return (
    <svg className={className ?? "contour-glyph"} viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <path d={c.minor} className="cg-minor" />
      <path d={c.major} className="cg-major" />
      <path d={c.low} className="cg-low" />
    </svg>
  );
}
