import { test } from "node:test";
import { deepStrictEqual, strictEqual, ok } from "node:assert/strict";
import { createMotionClock } from "./motion-clock.ts";

test("150 BPM clock exposes beat, phrase and loop positions", () => {
  let now = 0;
  const clock = createMotionClock({ now: () => now, playing: true });
  now = 6400;
  const first = clock.tick();
  deepStrictEqual([first.beats, first.phraseIndex, first.ringLoopIndex, first.loopIndex], [16, 2, 1, 0]);
  now = 25600;
  const loop = clock.tick();
  deepStrictEqual([loop.beats, loop.phraseIndex, loop.ringLoopIndex, loop.loopIndex], [64, 0, 4, 1]);
  strictEqual(loop.rate, 1);
});

function near(actual: number, expected: number) {
  ok(Math.abs(actual - expected) < 1e-9, `${actual} should be near ${expected}`);
}

test("pause eases out and play eases in over 400 ms without resetting time", () => {
  let now = 0;
  const clock = createMotionClock({ now: () => now, playing: true });
  now = 800;
  clock.setPlaying(false);
  now = 1000;
  near(clock.tick().rate, 0.25);
  now = 1200;
  near(clock.tick().beats, 7 / 3);
  strictEqual(clock.tick().rate, 0);
  now = 10000;
  near(clock.tick().beats, 7 / 3);
  clock.setPlaying(true);
  now = 10200;
  near(clock.tick().rate, 0.25);
  now = 10400;
  near(clock.tick().beats, 8 / 3);
  strictEqual(clock.tick().rate, 1);
});

test("beat subscribers receive every crossed beat once and can unsubscribe", () => {
  let now = 0;
  const clock = createMotionClock({ now: () => now, playing: true });
  const beats: number[] = [];
  const unsubscribe = clock.subscribeBeat((beat) => beats.push(beat));
  now = 1300;
  clock.tick();
  clock.tick();
  deepStrictEqual(beats, [1, 2, 3]);
  unsubscribe();
  now = 2000;
  clock.tick();
  deepStrictEqual(beats, [1, 2, 3]);
});

test("hidden and off-screen pauses preserve phase even when no frames arrive", () => {
  let now = 0;
  const sampled = createMotionClock({ now: () => now, playing: true });
  const suspended = createMotionClock({ now: () => now, playing: true });
  for (const departure of [1000, 25000, 60000]) {
    now = departure;
    sampled.setPlaying(false);
    suspended.setPlaying(false);
    for (const offset of [100, 200, 300, 400]) {
      now = departure + offset;
      sampled.tick();
    }
    now = departure + 12000;
    near(sampled.tick().beats, suspended.tick().beats);
    sampled.setPlaying(true);
    suspended.setPlaying(true);
    now += 400;
    near(sampled.tick().beats, suspended.tick().beats);
    strictEqual(suspended.tick().rate, 1);
  }
});

test("reversing a ramp preserves time and rate, and repeated requests do not restart it", () => {
  let now = 0;
  const clock = createMotionClock({ now: () => now, playing: true });
  clock.setPlaying(false);
  now = 200;
  const before = clock.tick();
  const reversed = clock.setPlaying(true);
  near(reversed.beats, before.beats);
  near(reversed.rate, 0.25);
  now = 400;
  near(clock.setPlaying(true).rate, 0.4375);
  now = 600;
  strictEqual(clock.tick().rate, 1);
});
