type Swappable = { changes?: Record<string, unknown[]>; events?: [start: number, duration: number][] };

/**
 * The motion sheet swaps a status chip with a 160 ms crossfade on the chip
 * layer: while its window is open, the outgoing and incoming Figma variants of
 * the whole chip overlap, each at its own position and hugged width.
 */
export function chipSwapAt({ changes = {}, events = [] }: Swappable, time: number) {
  for (let step = 0; step < 3; step++) {
    if (!Object.values(changes).some(values => values[step] !== values[step + 1])) continue;
    const [start, duration] = events[step]!;
    if (time >= start && time < start + duration) return { start, end: start + duration, progress: (time - start) / duration };
  }
  return undefined;
}
