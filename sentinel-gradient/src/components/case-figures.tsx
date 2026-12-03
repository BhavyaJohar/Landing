/**
 * Case figures: one static, server-rendered schematic per shipped project, so
 * each piece of work reads as its own system instead of another numbered row.
 * Pure SVG, no motion, no text inside the drawing (the steps are real HTML in
 * the caption). Colours come from --fig-* custom properties so the same figure
 * sits on the paper spread (home) or the dark ground (capabilities).
 */

import type { ReactElement } from "react";

export type CaseKind = "assistive" | "toxicity" | "detection";

type CaseStudy = {
  kind: CaseKind;
  meta: string;
  title: string;
  description: string;
  area: string;
  /** Anchor id of the competency row this work proves (capabilities page). */
  areaId: string;
};

/** Shared project facts, phrased once. Used by the capabilities "In practice" grid. */
export const caseStudies: CaseStudy[] = [
  {
    kind: "assistive",
    meta: "NIH-funded subcontract · Assistive vision",
    title: "AI vision for ultra-low vision assistive technology.",
    description:
      "As a subcontractor to Applied Universal Dynamics Corporation on NIH-funded GALVAT work, we developed AI vision capabilities for ultra-low vision users.",
    area: "02 · Computer Vision & Sensor Intelligence",
    areaId: "cap-vision",
  },
  {
    kind: "toxicity",
    meta: "NIH · OligoTox Open Data Challenge",
    title: "AI-based toxicity prediction.",
    description: "A toxicity prediction approach selected as a Phase 1 winner in the NIH OligoTox Open Data Challenge.",
    area: "01 · Applied Machine Learning Research",
    areaId: "cap-ml",
  },
  {
    kind: "detection",
    meta: "Computer vision · Edge devices",
    title: "Real-time detection in cluttered indoor spaces.",
    description:
      "Detection models for everyday objects in complex indoor environments, built to run with low latency on edge hardware.",
    area: "06 · Research Prototyping & Applied R&D",
    areaId: "cap-rnd",
  },
];

const flows: Record<CaseKind, string[]> = {
  assistive: ["Camera scene", "AI vision", "Assistive view"],
  toxicity: ["Sequence", "Learned features", "Toxicity score"],
  detection: ["Indoor frame", "On-device model", "Located objects"],
};

/** Corner brackets around a box: the site's "detected" mark. */
function brackets(x: number, y: number, w: number, h: number, l = 7) {
  return [
    `M${x} ${y + l}V${y}H${x + l}`,
    `M${x + w - l} ${y}H${x + w}V${y + l}`,
    `M${x + w} ${y + h - l}V${y + h}H${x + w - l}`,
    `M${x + l} ${y + h}H${x}V${y + h - l}`,
  ].join("");
}

/* ---------- GALVAT: a split lens. Left, the scene as low vision meets it;
   right, the same corridor with structure and the doorway made explicit. ---------- */

const corridor =
  "M0 0L130 60V120L0 200M320 0L190 60V120L320 200M130 60H190M130 120H190M64 200L146 120M256 200L174 120";
const door = "M230 144.6V67.4L270 59.7V169.2";
const doorFill = "M230 144.6V67.4L270 59.7V169.2Z";
const crate = "M196 152H226V174H196ZM196 152L204 146H234L226 152M226 174L234 168V146";

function AssistiveFigure() {
  return (
    <svg viewBox="0 0 320 200" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
      <defs>
        <clipPath id="sg-case-assistive-l">
          <rect x="0" y="0" width="160" height="200" />
        </clipPath>
        <clipPath id="sg-case-assistive-r">
          <rect x="160" y="0" width="160" height="200" />
        </clipPath>
        <filter id="sg-case-assistive-blur" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="2.4" />
        </filter>
      </defs>
      <g clipPath="url(#sg-case-assistive-l)">
        <g filter="url(#sg-case-assistive-blur)" className="f-faint">
          <path d={corridor} />
          <path d={door} />
          <path d={crate} />
        </g>
      </g>
      <g clipPath="url(#sg-case-assistive-r)">
        <path d={corridor} className="f-line f-bold" />
        <path d={doorFill} className="f-wash" />
        <path d={door} className="f-accent f-bold" />
        <path d={crate} className="f-line" />
        <path d={brackets(190, 140, 50, 40, 6)} className="f-accent" />
        <path d="M250 186l8-8 8 8M258 178v-20" className="f-accent" />
      </g>
      <path d="M160 8V192" className="f-accent f-dash" />
      <circle cx="160" cy="100" r="7" className="f-fill-bg f-accent" />
      <path d="M157 100h6" className="f-accent" />
    </svg>
  );
}

/* ---------- OligoTox: candidate strands read as a ledger, each scored
   against a threshold; the flagged strand shows the window that drove it. ---------- */

const strands = [
  { seq: "AUGCCGUAAGCUUCG", score: 0.28 },
  { seq: "GGCAUUGCGAUCCGA", score: 0.82, flag: [4, 8] as const },
  { seq: "CUAGGCAUCGUAGCA", score: 0.46 },
];
const ROWS = [52, 100, 148];
const TRACK_X = 222;
const TRACK_W = 80;
const THRESHOLD = 0.6;

function ToxicityFigure() {
  return (
    <svg viewBox="0 0 320 200" aria-hidden="true" focusable="false">
      {[28, 76, 124, 172].map((y) => (
        <path key={y} d={`M14 ${y}H306`} className="f-faint f-thin" />
      ))}
      {strands.map((s, r) => {
        const y = ROWS[r];
        const pts = s.seq.split("").map((_, i) => [22 + i * 12, y + (i % 2 ? 4 : -4)] as const);
        const flagged = Boolean(s.flag);
        return (
          <g key={s.seq}>
            {s.flag ? (
              <rect
                x={22 + s.flag[0] * 12 - 8}
                y={y - 13}
                width={(s.flag[1] - s.flag[0]) * 12 + 16}
                height="26"
                rx="13"
                className="f-wash f-accent"
              />
            ) : null}
            <path d={`M${pts.map(([x, py]) => `${x} ${py}`).join("L")}`} className={flagged ? "f-line" : "f-faint"} />
            {s.seq.split("").map((base, i) => {
              const purine = base === "A" || base === "G";
              const inWindow = s.flag && i >= s.flag[0] && i <= s.flag[1];
              return (
                <circle
                  key={i}
                  cx={pts[i][0]}
                  cy={pts[i][1]}
                  r={purine ? 3.6 : 3}
                  className={
                    inWindow
                      ? purine
                        ? "f-fill-accent"
                        : "f-fill-bg f-accent"
                      : purine
                        ? "f-fill-line"
                        : "f-fill-bg f-line"
                  }
                />
              );
            })}
            <path d={`M202 ${y}H212`} className="f-faint" />
            <rect x={TRACK_X} y={y - 4} width={TRACK_W} height="8" rx="4" className="f-track" />
            <rect
              x={TRACK_X}
              y={y - 4}
              width={TRACK_W * s.score}
              height="8"
              rx="4"
              className={flagged ? "f-fill-accent" : "f-fill-line f-dim"}
            />
          </g>
        );
      })}
      <path
        d={`M${TRACK_X + TRACK_W * THRESHOLD} 30V172`}
        className="f-accent f-dash"
      />
      <path d={`M${TRACK_X + TRACK_W * THRESHOLD - 5} 26l5 6 5-6`} className="f-accent" />
    </svg>
  );
}

/* ---------- Edge detection: a viewfinder over a cluttered room. Every
   everyday object is located; the small, occluded one is the hard case. ---------- */

function DetectionFigure() {
  return (
    <svg viewBox="0 0 320 200" aria-hidden="true" focusable="false">
      {/* room */}
      <path d="M0 112H320M40 200L96 112M160 200V112M280 200L224 112M0 146H320" className="f-faint" />
      <path d="M200 24h60v44h-60zM230 24v44M200 46h60" className="f-faint" />
      {/* table + mug */}
      <path d="M70 118H170M78 124V162M162 124V162M70 118v6h100v-6" className="f-line" />
      <path d="M140 102h12v14h-12zM152 106c6 0 6 7 0 7" className="f-line" />
      {/* chair */}
      <path d="M190 140H222M218 140V98M192 140V172M220 140V172M218 98h5" className="f-line" />
      {/* plant */}
      <path d="M270 150H292L288 176H274ZM281 150C276 134 268 128 260 126M281 150C284 132 292 124 302 120M281 150C281 136 282 124 280 112" className="f-line" />
      {/* bag on the floor */}
      <path d="M20 152h30v22H20zM26 152c0-10 18-10 18 0" className="f-line" />

      {/* detections */}
      <g className="f-line f-dim">
        <path d={brackets(62, 110, 116, 58)} />
        <path d={brackets(184, 92, 44, 86)} />
        <path d={brackets(254, 106, 52, 76)} />
        <path d={brackets(12, 136, 46, 44)} />
      </g>
      <path d={brackets(134, 96, 26, 24, 6)} className="f-accent f-bold" />
      <rect x="134" y="86" width="26" height="6" rx="2" className="f-fill-accent" />

      {/* viewfinder + on-device chip */}
      <path d={brackets(6, 6, 308, 188, 16)} className="f-accent" />
      <rect x="22" y="20" width="26" height="26" rx="3" className="f-fill-bg f-line" />
      <rect x="29" y="27" width="12" height="12" rx="1.5" className="f-fill-accent" />
      <path d="M27 16v4M35 16v4M43 16v4M27 46v4M35 46v4M43 46v4M18 25h4M18 33h4M18 41h4M48 25h4M48 33h4M48 41h4" className="f-line f-thin" />
      <path d="M58 33h20" className="f-accent f-dash" />
      <circle cx="84" cy="33" r="3" className="f-fill-accent" />
    </svg>
  );
}

const drawings: Record<CaseKind, () => ReactElement> = {
  assistive: AssistiveFigure,
  toxicity: ToxicityFigure,
  detection: DetectionFigure,
};

export function CaseFigure({ kind, className }: { kind: CaseKind; className?: string }) {
  const Drawing = drawings[kind];
  return (
    <figure className={className ? `case-fig ${className}` : "case-fig"} data-kind={kind}>
      <div className="case-fig__frame">
        <Drawing />
      </div>
      <figcaption className="case-fig__flow">
        <span className="case-fig__tag">Schematic</span>
        <ol>
          {flows[kind].map((step, i) => (
            <li key={step}>
              {i > 0 ? (
                <span className="case-fig__arrow" aria-hidden="true">
                  →
                </span>
              ) : null}
              {step}
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
