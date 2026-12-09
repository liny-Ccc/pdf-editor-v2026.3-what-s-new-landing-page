import { BEAT_MS } from "./motion-clock.ts";

export const COLUMN_MS = 1.5 * BEAT_MS;
export const SCENE_MS = 6 * BEAT_MS;
export const BURST_TRAVEL_MS = 500;
export const BURST_SETTLE_MS = 300;
export const USE_CASE_ENTRANCE = [0, 2, 4].map((beat, index) => ({
  start: beat * BEAT_MS,
  land: beat * BEAT_MS + COLUMN_MS,
  burst: index === 0 ? null : beat * BEAT_MS + COLUMN_MS,
  rest: beat * BEAT_MS + COLUMN_MS + SCENE_MS,
}));

/** Finite offsets; elapsed time is never wrapped back to the entrance. */
export function sampleUseCase(index: number, elapsedMs: number, reduced = false) {
  const column = USE_CASE_ENTRANCE[index]!;
  const elapsed = reduced ? column.rest : elapsedMs;
  return {
    columnMs: Math.max(0, Math.min(COLUMN_MS, elapsed - column.start)),
    sceneMs: Math.max(0, Math.min(SCENE_MS, elapsed - column.land)),
    burstMs: column.burst === null || elapsed < column.burst ? null
      : Math.min(BURST_TRAVEL_MS + BURST_SETTLE_MS, elapsed - column.burst),
    done: elapsed >= column.rest,
  };
}
