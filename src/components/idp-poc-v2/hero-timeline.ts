import type { SceneNode, Track, TrackValue } from "./hero-scene";

export const HERO_LOOP_S = 24;
// Both Figma timelines hold every property here (including ±50 ms). This is
// the delivered split view with confirmed Total and the overhanging output.
export const HERO_STILL_S = 20;
export function heroSeconds(clockBeats: number): number {
  return ((HERO_STILL_S + clockBeats * 0.4) % HERO_LOOP_S + HERO_LOOP_S) % HERO_LOOP_S;
}

/** Solve x(u) first; y is deliberately unclamped for the approved back pops. */
export function cubicBezier(x: number, curve: readonly number[]): number {
  const [x1 = 0, y1 = 0, x2 = 1, y2 = 1] = curve;
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const at = (u: number, a: number, b: number) => 3 * (1-u)**2 * u * a + 3 * (1-u) * u*u * b + u**3;
  const slope = (u: number) => 3 * (1-u)**2 * x1 + 6 * (1-u)*u*(x2-x1) + 3*u*u*(1-x2);
  let u = x;
  for (let i = 0; i < 8; i++) {
    const error = at(u,x1,x2)-x;
    if (Math.abs(error) < 1e-9) return at(u,y1,y2);
    const derivative = slope(u);
    if (Math.abs(derivative) < 1e-7) break;
    const next = u - error/derivative;
    if (next < 0 || next > 1) break;
    u = next;
  }
  let low = 0, high = 1;
  for (let i = 0; i < 40; i++) {
    u = (low+high)/2;
    const position = at(u,x1,x2);
    if (Math.abs(position-x) < 1e-10) break;
    if (position < x) low = u; else high = u;
  }
  return at(u,y1,y2);
}
export function valueAt(track: Track, t: number): TrackValue {
  const first = track[0];
  if (!first) throw new Error("Empty hero track");
  if (t <= first[0]) return first[1];
  for (let i = 1; i < track.length; i++) {
    const current = track[i]!;
    const previous = track[i-1]!;
    if (t >= current[0]) continue;
    const easing = current[2];
    if (easing === "HOLD") return previous[1];
    let progress = (t-previous[0])/(current[0]-previous[0]);
    if (easing !== "LINEAR") {
      const curve = Array.isArray(easing) ? easing : easing.bz;
      if (!curve) throw new Error(`Unsupported easing: ${JSON.stringify(easing)}`);
      progress = cubicBezier(progress, curve);
    }
    const from = previous[1], to = current[1];
    if (Array.isArray(from) && Array.isArray(to)) return from.map((v,j) => v + (to[j]!-v)*progress);
    if (typeof from === "number" && typeof to === "number") return from + (to-from)*progress;
    throw new Error("Incompatible hero keyframe values");
  }
  return track[track.length-1]![1];
}
export function rgba(color: readonly number[], opacity = 1): string {
  return `rgba(${color[0]! * 255},${color[1]! * 255},${color[2]! * 255},${(color[3] ?? 1)*opacity})`;
}
export function restingMatrix(node: SceneNode): string {
  const [a,b,x,c,d,y] = node.m;
  return `matrix(${a},${c},${b},${d},${x},${y})`;
}
/** Every animated value of a node at time t, keyed by track field ("fills.0" for paints). */
export type TrackSample = Record<string, TrackValue>;
export function sampleTracks(node: SceneNode, t: number): TrackSample {
  const sample: TrackSample = {};
  for (const [field,value] of Object.entries(node.tracks ?? {})) {
    if (Array.isArray(value)) sample[field] = valueAt(value as Track,t);
    else for (const [index,track] of Object.entries(value as Record<string,Track>)) sample[`${field}.${index}`] = valueAt(track,t);
  }
  return sample;
}
/** CSS property names and string values: identical input for SSR and DOM writes. */
export function styleFromSample(node: SceneNode, sample: TrackSample): Record<string, string> {
  const tracks = node.tracks;
  if (!tracks) return {};
  const result: Record<string,string> = {};
  const number = (field: string, fallback: number): number => {
    const value = sample[field];
    return typeof value === "number" ? value : fallback;
  };
  if (tracks.TRANSLATION_X || tracks.TRANSLATION_Y || tracks.ROTATION || tracks.SCALE_X || tracks.SCALE_Y || tracks.SCALE_XY) {
    const scale = sample["SCALE_XY"] ?? [1,1];
    const [sx = 1, sy = 1] = typeof scale === "number" ? [scale,scale] : scale;
    result['transform'] = `translate(${number("TRANSLATION_X",0)}px,${number("TRANSLATION_Y",0)}px) ${restingMatrix(node)} translate(${node.w/2}px,${node.h/2}px) rotate(${-number("ROTATION",0)}deg) scale(${number("SCALE_X",sx)},${number("SCALE_Y",sy)}) translate(${-node.w/2}px,${-node.h/2}px)`;
  }
  if (tracks.OPACITY) result['opacity'] = String(number("OPACITY",1));
  if (tracks.WIDTH) result['width'] = `${number("WIDTH",node.w)}px`;
  if (tracks.HEIGHT) result['height'] = `${number("HEIGHT",node.h)}px`;
  if (tracks.STROKE_WEIGHT) result["--hero-stroke-width"] = `${number("STROKE_WEIGHT",1)}px`;
  if (tracks.PATH_TRIM_END) result["--hero-trim"] = String(number("PATH_TRIM_END",1));
  for (const field of ["fills","strokes"] as const) {
    for (const index of Object.keys(tracks[field] ?? {})) {
      result[`--hero-${field}-${index}`] = rgba(sample[`${field}.${index}`] as number[], node[field]?.[Number(index)]?.opacity);
    }
  }
  return result;
}
export function nodeStyleAt(node: SceneNode, t: number): Record<string, string> {
  return styleFromSample(node, sampleTracks(node,t));
}
