/**
 * Deterministic contour geometry. Pure functions, no randomness.
 * The same field definition drives the SVG poster (marching squares) and the
 * WebGL shader (generated GLSL), so both draw identical iso-lines.
 */

/** [x, y, amplitude, sigma] in view units */
export type Bump = readonly [number, number, number, number];

export type FieldSpec = {
  w: number;
  h: number;
  bumps: readonly Bump[];
};

export function fieldAt(spec: FieldSpec, x: number, y: number) {
  let v = 0;
  for (const [bx, by, a, s] of spec.bumps) {
    const dx = x - bx;
    const dy = y - by;
    v += a * Math.exp(-(dx * dx + dy * dy) / (2 * s * s));
  }
  return v;
}

export type ContourSet = {
  minor: string;
  major: string;
  low: string;
};

/**
 * Marching squares with segment chaining. Returns path data grouped as
 * minor lines, every fifth (major) line, and the lowest closed level.
 */
export function contours(spec: FieldSpec, cols: number, rows: number, step: number, precision = 0): ContourSet {
  const { w, h } = spec;
  const dx = w / cols;
  const dy = h / rows;
  const stride = cols + 1;
  const vals = new Float64Array(stride * (rows + 1));
  let min = Infinity;
  let max = -Infinity;
  for (let j = 0; j <= rows; j++) {
    for (let i = 0; i <= cols; i++) {
      const v = fieldAt(spec, i * dx, j * dy);
      vals[j * stride + i] = v;
      if (v < min) min = v;
      if (v > max) max = v;
    }
  }
  const V = (i: number, j: number) => vals[j * stride + i];
  const f = 10 ** precision;
  const r = (n: number) => Math.round(n * f) / f;

  let minor = "";
  let major = "";
  let low = "";
  const kMin = Math.ceil(min / step);
  const kMax = Math.floor(max / step);

  for (let k = kMin; k <= kMax; k++) {
    const L = k * step;
    const pts = new Map<string, string>();
    const segs: Array<[string, string]> = [];

    const edge = (horizontal: boolean, i: number, j: number) => {
      const key = `${horizontal ? "h" : "v"}${i},${j}`;
      if (!pts.has(key)) {
        let x: number;
        let y: number;
        if (horizontal) {
          const a = V(i, j);
          const b = V(i + 1, j);
          x = (i + (L - a) / (b - a)) * dx;
          y = j * dy;
        } else {
          const a = V(i, j);
          const b = V(i, j + 1);
          x = i * dx;
          y = (j + (L - a) / (b - a)) * dy;
        }
        pts.set(key, `${r(x)} ${r(y)}`);
      }
      return key;
    };

    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const a = V(i, j);
        const b = V(i + 1, j);
        const c = V(i + 1, j + 1);
        const d = V(i, j + 1);
        const idx = (a > L ? 8 : 0) | (b > L ? 4 : 0) | (c > L ? 2 : 0) | (d > L ? 1 : 0);
        if (idx === 0 || idx === 15) continue;
        const T = () => edge(true, i, j);
        const B = () => edge(true, i, j + 1);
        const Lf = () => edge(false, i, j);
        const R = () => edge(false, i + 1, j);
        switch (idx) {
          case 1:
          case 14:
            segs.push([Lf(), B()]);
            break;
          case 2:
          case 13:
            segs.push([B(), R()]);
            break;
          case 3:
          case 12:
            segs.push([Lf(), R()]);
            break;
          case 4:
          case 11:
            segs.push([T(), R()]);
            break;
          case 5:
            segs.push([Lf(), T()], [B(), R()]);
            break;
          case 6:
          case 9:
            segs.push([T(), B()]);
            break;
          case 7:
          case 8:
            segs.push([Lf(), T()]);
            break;
          case 10:
            segs.push([T(), R()], [Lf(), B()]);
            break;
        }
      }
    }

    const adj = new Map<string, number[]>();
    segs.forEach(([p, q], n) => {
      if (!adj.has(p)) adj.set(p, []);
      if (!adj.has(q)) adj.set(q, []);
      adj.get(p)!.push(n);
      adj.get(q)!.push(n);
    });
    const used = new Uint8Array(segs.length);
    const walk = (chain: string[]) => {
      for (;;) {
        const last = chain[chain.length - 1];
        const next = adj.get(last)!.find((n) => !used[n]);
        if (next === undefined) return;
        used[next] = 1;
        const [p, q] = segs[next];
        chain.push(p === last ? q : p);
      }
    };

    let d = "";
    for (let n = 0; n < segs.length; n++) {
      if (used[n]) continue;
      used[n] = 1;
      const chain = [segs[n][0], segs[n][1]];
      walk(chain);
      chain.reverse();
      walk(chain);
      d += "M" + chain.map((key) => pts.get(key)).join("L");
    }

    if (k === kMin) low = d;
    if ((((k % 5) + 5) % 5) === 0) major += d;
    else minor += d;
  }

  return { minor, major, low };
}

/** Gradient descent on the field. Returns the visited points, thinned. */
export function descent(spec: FieldSpec, start: readonly [number, number], lr = 4000, maxStep = 9) {
  let x = start[0];
  let y = start[1];
  const out: Array<[number, number]> = [[x, y]];
  const e = 0.5;
  for (let n = 0; n < 4000; n++) {
    const gx = (fieldAt(spec, x + e, y) - fieldAt(spec, x - e, y)) / (2 * e);
    const gy = (fieldAt(spec, x, y + e) - fieldAt(spec, x, y - e)) / (2 * e);
    let sx = -gx * lr;
    let sy = -gy * lr;
    const len = Math.hypot(sx, sy);
    if (len < 0.35) break;
    if (len > maxStep) {
      sx = (sx / len) * maxStep;
      sy = (sy / len) * maxStep;
    }
    x += sx;
    y += sy;
    out.push([x, y]);
  }
  const thin = out.filter((_, i) => i % 3 === 0);
  const end = out[out.length - 1];
  thin.push(end);
  const d = "M" + thin.map(([px, py]) => `${Math.round(px * 10) / 10} ${Math.round(py * 10) / 10}`).join("L");
  return { d, end: [Math.round(end[0]), Math.round(end[1])] as const };
}

const glf = (n: number) => n.toExponential(6);

/** GLSL fragment shader drawing the same iso-lines as `contours` (xMaxYMid slice mapping). */
export function contourFragmentShader(spec: FieldSpec, step: number) {
  const terms = spec.bumps
    .map(([x, y, a, s]) => {
      const c = `vec2(${glf(x)}, ${glf(y)})`;
      return `  { vec2 d = p - ${c}; v += ${glf(a)} * exp(-dot(d, d) * ${glf(1 / (2 * s * s))}); }`;
    })
    .join("\n");
  const W = glf(spec.w);
  const H = glf(spec.h);
  return `precision highp float;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform float uHover;
uniform float uLine;
float field(vec2 p) {
  float v = 0.0;
${terms}
  return v;
}
vec2 toView(vec2 px) {
  float s = max(uRes.x / ${W}, uRes.y / ${H});
  return vec2(${W} - (uRes.x - px.x) / s, ${H} * 0.5 + (px.y - uRes.y * 0.5) / s);
}
void main() {
  vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 p = toView(px);
  float v = field(p) / ${glf(step)};
  float fw = max(fwidth(v), 1.0e-5);
  float dist = abs(fract(v - 0.5) - 0.5) / fw;
  float line = clamp(uLine * 0.5 + 0.5 - dist, 0.0, 1.0);
  float k = floor(v + 0.5);
  float major = 1.0 - step(0.5, mod(k, 5.0));
  vec3 ground = vec3(0.0431, 0.0863, 0.1412);
  vec3 muted = vec3(0.5608, 0.6314, 0.6902);
  vec3 grayAz = vec3(0.3137, 0.3686, 0.4157);
  vec3 col = mix(mix(ground, muted, 0.2), grayAz, major);
  vec2 m = toView(uMouse);
  float mk = floor(field(m) / ${glf(step)} + 0.5);
  float hoverLine = (1.0 - step(0.5, abs(k - mk))) * (1.0 - smoothstep(60.0, 320.0, distance(p, m))) * uHover;
  col = mix(col, mix(grayAz, muted, major * 0.6), hoverLine);
  gl_FragColor = vec4(mix(ground, col, line), 1.0);
}
`;
}

/* ---------- Field definitions ---------- */

export const HERO_FIELD: FieldSpec = {
  w: 1600,
  h: 900,
  bumps: [
    [1080, 560, -0.45, 640],
    [1150, 660, -0.95, 200],
    [1300, 170, 0.8, 210],
    [1500, 560, 0.45, 160],
    [700, 330, 0.55, 230],
    [300, 760, -0.35, 220],
    [240, 160, 0.3, 200],
  ],
};
export const HERO_STEP = 0.085;
export const HERO_START = [1262, 300] as const;

/** Six capability landscapes on a 200 x 200 plate. */
export const GLYPH_FIELDS: Record<string, FieldSpec> = {
  basin: { w: 200, h: 200, bumps: [[100, 104, -1, 52]] },
  saddle: {
    w: 200,
    h: 200,
    bumps: [
      [52, 52, 0.8, 42],
      [148, 148, 0.8, 42],
      [148, 52, -0.8, 42],
      [52, 148, -0.8, 42],
    ],
  },
  ridge: {
    w: 200,
    h: 200,
    bumps: [
      [36, 164, 0.7, 34],
      [76, 124, 0.8, 34],
      [116, 88, 0.8, 34],
      [160, 44, 0.7, 34],
    ],
  },
  multiBasin: {
    w: 200,
    h: 200,
    bumps: [
      [62, 68, -0.9, 34],
      [146, 84, -0.7, 30],
      [98, 150, -1, 38],
    ],
  },
  plateau: {
    w: 200,
    h: 200,
    bumps: [
      [70, 70, 0.5, 34],
      [130, 70, 0.5, 34],
      [70, 130, 0.5, 34],
      [130, 130, 0.5, 34],
      [100, 100, 0.35, 30],
    ],
  },
  channel: {
    w: 200,
    h: 200,
    bumps: [
      [18, 36, -0.6, 30],
      [64, 84, -0.65, 30],
      [116, 110, -0.65, 30],
      [176, 168, -0.6, 30],
      [160, 40, 0.5, 46],
      [36, 168, 0.5, 46],
    ],
  },
};

export const GLYPH_ORDER = ["basin", "saddle", "ridge", "multiBasin", "plateau", "channel"] as const;

export function glyphContours(name: string) {
  const spec = GLYPH_FIELDS[name];
  let min = Infinity;
  let max = -Infinity;
  for (let j = 0; j <= 40; j++) {
    for (let i = 0; i <= 40; i++) {
      const v = fieldAt(spec, i * 5, j * 5);
      if (v < min) min = v;
      if (v > max) max = v;
    }
  }
  return contours(spec, 50, 50, (max - min) / 11, 1);
}

/** A tall band for the About hero. */
export const BAND_FIELD: FieldSpec = {
  w: 480,
  h: 600,
  bumps: [
    [300, 180, 0.8, 110],
    [180, 420, -0.7, 120],
    [420, 520, 0.4, 90],
    [60, 120, -0.3, 90],
  ],
};
