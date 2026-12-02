import { HERO_FIELD, HERO_START, HERO_STEP, contourFragmentShader, contours, descent } from "@/lib/contours";
import { ContourField } from "@/components/contour-field";
import { HeroSettle } from "@/components/hero-settle";

const VIEW = `0 0 ${HERO_FIELD.w} ${HERO_FIELD.h}`;

/**
 * Server-rendered contour poster with the descent path. The WebGL field
 * (desktop, motion allowed, WebGL available) mounts beneath the overlay and
 * replaces only the iso-lines once it has painted.
 */
export function ContourHero() {
  const lines = contours(HERO_FIELD, 80, 45, HERO_STEP);
  const path = descent(HERO_FIELD, HERO_START);
  const [ex, ey] = path.end;
  const frag = contourFragmentShader(HERO_FIELD, HERO_STEP);

  return (
    <div className="hero-field" aria-hidden="true">
      <svg className="hero-field__poster" viewBox={VIEW} preserveAspectRatio="xMaxYMid slice" focusable="false">
        <path d={lines.minor} className="poster-minor" />
        <path d={lines.major} className="poster-major" />
      </svg>
      <ContourField frag={frag} />
      <HeroSettle />
      <div className="hero-field__scrim" />
      <svg className="hero-field__overlay" viewBox={VIEW} preserveAspectRatio="xMaxYMid slice" focusable="false">
        <path d={path.d} pathLength={1} className="descent-path" />
        <g className="descent-marker" style={{ transformOrigin: `${ex}px ${ey}px` }}>
          <circle cx={ex} cy={ey} r={14} className="descent-ring" />
          <circle cx={ex} cy={ey} r={5} className="descent-dot" />
        </g>
        <text x={ex + 26} y={ey + 5} className="descent-readout">
          ∇f = 0 · validated minimum
        </text>
      </svg>
    </div>
  );
}
