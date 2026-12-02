import { BAND_FIELD, contours, descent } from "@/lib/contours";
import { BookendIsland } from "@/components/bookend-island";

const VIEW = `0 0 ${BAND_FIELD.w} ${BAND_FIELD.h}`;
const BOOKEND_START = [340, 250] as const;

/**
 * Home close-band bookend: a second descent on the band field that comes to
 * rest beside the capability statement download. Server-rendered and fully
 * drawn; the island only arms a single draw when motion is allowed.
 */
export function BookendContour() {
  const lines = contours(BAND_FIELD, 48, 60, 0.09);
  const path = descent(BAND_FIELD, BOOKEND_START);
  const [ex, ey] = path.end;

  return (
    <BookendIsland>
      <svg className="bookend__svg" viewBox={VIEW} preserveAspectRatio="xMidYMid slice" focusable="false">
        <path d={lines.minor} className="poster-minor" />
        <path d={lines.major} className="poster-major" />
        <path d={path.d} pathLength={1} className="bookend-path" />
        <g className="bookend-marker" style={{ transformOrigin: `${ex}px ${ey}px` }}>
          <circle cx={ex} cy={ey} r={11} className="bookend-ring" />
          <circle cx={ex} cy={ey} r={4} className="bookend-dot" />
        </g>
      </svg>
      <div className="bookend__scrim" />
    </BookendIsland>
  );
}
