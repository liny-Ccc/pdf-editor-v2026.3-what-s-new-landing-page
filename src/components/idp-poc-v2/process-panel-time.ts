// Dependency-free so node:test can load it: 150 BPM (motion-clock BEAT_MS) and
// 4 × 16 beats (process-state PROCESS_LOOP_BEATS).
const BEAT_S = 0.4;
const PROCESS_LOOP_BEATS = 64;

/** Approved Figma timeline 75:3412: 29.6 s, with a pause demo from 03. */
export const PANEL_LOOP_S = 29.6;
/** The Figma pause: 03 → Overview over 14.4–14.8 s, held until play at 18.0–18.4 s. */
export const PANEL_PAUSE_S = 14.4;
export const PANEL_PLAY_S = 18.0;
export const PANEL_RESUME_S = 18.4;
// Clock beat 1 (just after the 01 morph-in) is Figma time 0.
const START_S = BEAT_S;
const PAUSE_CLOCK_S = PANEL_PAUSE_S + START_S;

/** Figma time for a playing section clock; the pause demo is never sampled. */
export function panelSeconds(sequenceBeat: number): number {
  const loopBeat = ((sequenceBeat % PROCESS_LOOP_BEATS) + PROCESS_LOOP_BEATS) % PROCESS_LOOP_BEATS;
  const clock = loopBeat * BEAT_S;
  if (clock < START_S) return clock - START_S + PANEL_LOOP_S;
  if (clock < PAUSE_CLOCK_S) return clock - START_S;
  return clock - PAUSE_CLOCK_S + PANEL_RESUME_S;
}

/** The Figma overview hold, when every overview value has settled. */
export const PANEL_HOLD_S = 16;
export type PanelSample = Record<string, number | number[]>;
/** Where the overview transition is in Figma time: entering at 14.4→, leaving at 18.0→18.4. */
export type OverviewTime = { phase: "in" | "out"; time: number } | null;

/** 0 at the step side of the Figma transition, 1 at the overview hold. */
export function overviewProgress(from: number | number[], to: number | number[], at: number | number[]): number | null {
  const a = typeof from === "number" ? [from] : from;
  const b = typeof to === "number" ? [to] : to;
  const x = typeof at === "number" ? [at] : at;
  let index = -1, span = 0;
  for (let i = 0; i < a.length; i++) {
    const d = Math.abs((b[i] ?? 0) - (a[i] ?? 0));
    if (d > span) { span = d; index = i; }
  }
  if (span < 1e-6) return null;
  return ((x[index] ?? 0) - (a[index] ?? 0)) / ((b[index] ?? 0) - (a[index] ?? 0));
}

/**
 * Window chrome and step containers: move from their value at the current step
 * time `tc` to their overview value, along each element's own Figma pause (or
 * play) curve. Values the Figma pause leaves unchanged use `fallback` progress.
 */
export function blendTowardOverview(sampleAt: (t: number) => PanelSample, tc: number, overview: OverviewTime, fallback: number): PanelSample {
  const current = sampleAt(tc);
  if (!overview) return current;
  const from = sampleAt(overview.phase === "in" ? PANEL_PAUSE_S : PANEL_RESUME_S);
  const to = sampleAt(overview.phase === "in" ? PANEL_HOLD_S : PANEL_PLAY_S);
  const at = sampleAt(overview.time);
  const result: PanelSample = {};
  for (const [field,value] of Object.entries(current)) {
    const target = to[field] ?? value;
    const progress = overviewProgress(from[field] ?? value, target, at[field] ?? value) ?? fallback;
    result[field] = typeof value === "number"
      ? value + ((target as number) - value) * progress
      : value.map((v,i) => v + (((target as number[])[i] ?? v) - v) * progress);
  }
  return result;
}
