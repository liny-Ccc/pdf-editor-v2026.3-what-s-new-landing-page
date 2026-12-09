import { test } from "node:test";
import { deepStrictEqual, strictEqual } from "node:assert/strict";
import { USE_CASE_ENTRANCE, sampleUseCase } from "./use-case-timeline.ts";

test("approved hand-offs land the next column, burst its preceding line, then play its scene", () => {
  deepStrictEqual(USE_CASE_ENTRANCE.map(column => [column.start, column.land, column.burst, column.rest]),
    [[0, 600, null, 3000], [800, 1400, 1400, 3800], [1600, 2200, 2200, 4600]]);
  strictEqual(sampleUseCase(1, 1399).sceneMs, 0);
  strictEqual(sampleUseCase(1, 1400).burstMs, 0);
  strictEqual(sampleUseCase(1, 1401).sceneMs, 1);
  strictEqual(sampleUseCase(2, 2200).burstMs, 0);
});

test("the one-shot rests indefinitely and reduced motion skips directly to the same final state", () => {
  deepStrictEqual([0, 1, 2].map(index => sampleUseCase(index, 60000)), [
    { columnMs: 600, sceneMs: 2400, burstMs: null, done: true },
    { columnMs: 600, sceneMs: 2400, burstMs: 800, done: true },
    { columnMs: 600, sceneMs: 2400, burstMs: 800, done: true },
  ]);
  for (const index of [0, 1, 2]) deepStrictEqual(sampleUseCase(index, -1, true), sampleUseCase(index, Infinity));
});
