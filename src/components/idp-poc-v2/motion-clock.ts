export const BEAT_MS = 400;
export const PHRASE_BEATS = 8;
export const RING_LOOP_BEATS = 16;
export const HERO_LOOP_BEATS = 64;

export function createMotionClock({ now, playing = false }: { now: () => number; playing?: boolean }) {
  let lastTime = now();
  let beats = 0;
  let target = playing ? 1 : 0;
  let startRate = target;
  let transitionAt = lastTime - BEAT_MS;
  const listeners = new Set<(beat: number) => void>();

  function rateAt(time: number) {
    const progress = Math.max(0, Math.min(1, (time - transitionAt) / BEAT_MS));
    const eased = target === 1 ? progress ** 2 : 1 - (1 - progress) ** 2;
    return startRate + (target - startRate) * eased;
  }

  // Exact area under the rate curve, including a completed ramp. Suspended
  // browser frames cannot turn hidden wall time into animation time.
  function elapsedAt(time: number) {
    const elapsed = Math.max(0, time - transitionAt);
    const progress = Math.min(1, elapsed / BEAT_MS);
    const area = target === 1 ? progress ** 3 / 3 : progress ** 2 - progress ** 3 / 3;
    return BEAT_MS * (startRate * progress + (target - startRate) * area)
      + target * Math.max(0, elapsed - BEAT_MS);
  }

  function tick() {
    const time = Math.max(lastTime, now());
    const previousBeat = Math.floor(beats);
    beats += (elapsedAt(time) - elapsedAt(lastTime)) / BEAT_MS;
    lastTime = time;
    const rate = rateAt(time);
    for (let beat = previousBeat + 1; beat <= Math.floor(beats); beat++) {
      for (const listener of listeners) listener(beat);
    }
    return {
      beats, rate, playing: target === 1, running: target === 1 || rate > 0,
      phraseIndex: Math.floor(beats / PHRASE_BEATS) % 8,
      ringLoopIndex: Math.floor(beats / RING_LOOP_BEATS),
      loopIndex: Math.floor(beats / HERO_LOOP_BEATS),
    };
  }

  return {
    tick,
    setPlaying(playing: boolean) {
      const state = tick();
      const nextTarget = playing ? 1 : 0;
      if (nextTarget !== target) {
        startRate = state.rate;
        target = nextTarget;
        transitionAt = lastTime;
      }
      return tick();
    },
    subscribeBeat(listener: (beat: number) => void) {
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    },
  };
}

export type MotionClock = ReturnType<typeof createMotionClock>;
