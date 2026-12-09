export function connectorFill(index: number, focusIndex: number, progress: number): number {
  if (index < focusIndex) return 1;
  if (index > focusIndex) return 0;
  return Math.max(0, Math.min(1, progress));
}

export function isFocused(index: number, focusIndex: number, paused: boolean): boolean {
  return paused || index === focusIndex;
}
export const PROCESS_STEP_BEATS = 16;
export const PROCESS_LOOP_BEATS = 4 * PROCESS_STEP_BEATS;

export function sampleProcess(beats: number, paused = false) {
  const loopBeat = Math.max(0, beats) % PROCESS_LOOP_BEATS;
  const focusIndex = Math.floor(loopBeat / PROCESS_STEP_BEATS);
  const stepBeat = loopBeat % PROCESS_STEP_BEATS;
  const travel = Math.max(0, Math.min(1, (stepBeat - 14) / 2));
  const eased = travel * travel * (3 - 2 * travel);
  return {
    focusIndex,
    stepBeat,
    focused: [0, 1, 2, 3].map(index => isFocused(index, focusIndex, paused)),
    connectors: [0, 1, 2].map(index => paused ? 1 : focusIndex === 3
      ? Math.max(0, Math.min(1, 3 * (1 - eased) - index))
      : connectorFill(index, focusIndex, eased)),
  };
}

