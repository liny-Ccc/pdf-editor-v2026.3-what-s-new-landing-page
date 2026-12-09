import { describe, test } from "node:test";
import { deepStrictEqual as eq, strictEqual } from "node:assert/strict";
import { connectorFill, isFocused, sampleProcess } from "./process-state.ts";

describe("process connector fill", () => {
  test("matches the static V2 state with step 02 in focus", () => {
    eq([0, 1, 2].map((index) => connectorFill(index, 1, 0.47)), [1, 0.47, 0]);
  });

  test("fills completed connectors and leaves future connectors empty at every step", () => {
    eq(
      [0, 1, 2, 3].map((focusIndex) =>
        [0, 1, 2].map((index) => connectorFill(index, focusIndex, 0.5)),
      ),
      [[0.5, 0, 0], [1, 0.5, 0], [1, 1, 0.5], [1, 1, 1]],
    );
  });

  test("supports empty and complete progress at hand-off boundaries", () => {
    eq([0, 1, 2].map((index) => connectorFill(index, 1, 0)), [1, 0, 0]);
    eq([0, 1, 2].map((index) => connectorFill(index, 1, 1)), [1, 1, 0]);
    eq([0, 1, 2].map((index) => connectorFill(index, 2, 0)), [1, 1, 0]);
  });

  test("keeps the outgoing connector fill within zero and one", () => {
    strictEqual(connectorFill(1, 1, -0.2), 0);
    strictEqual(connectorFill(1, 1, 1.2), 1);
  });
});

describe("process focus", () => {
  test("only the current step is focused while playing", () => {
    for (const focusIndex of [0, 1, 2, 3]) {
      eq(
        [0, 1, 2, 3].map((index) => isFocused(index, focusIndex, false)),
        [0, 1, 2, 3].map((index) => index === focusIndex),
      );
    }
  });

  test("all steps are focused while paused regardless of the current step", () => {
    for (const focusIndex of [0, 1, 2, 3]) {
      eq([0, 1, 2, 3].map((index) => isFocused(index, focusIndex, true)), [true, true, true, true]);
    }
  });
});


describe("process timeline", () => {
  test("pause shows every step and a full line while preserving the underlying time", () => {
    const state = sampleProcess(37, true);
    eq(state.focused, [true, true, true, true]);
    eq(state.connectors, [1, 1, 1]);
    strictEqual(state.focusIndex, 2);
    strictEqual(state.stepBeat, 5);
    eq(sampleProcess(37).focused, [false, false, true, false]);
  });
  test("drains from 04 back to 01 over the final two beats without a reset snap", () => {
    eq([62, 63, 64].map(beat => sampleProcess(beat).connectors),
      [[1, 1, 1], [1, 0.5, 0], [0, 0, 0]]);
  });
  test("fills only in the final two beats, arriving at each hand-off", () => {
    eq([0, 13, 14, 15, 16, 30, 31, 32, 47, 48].map(
      beat => sampleProcess(beat).connectors,
    ), [[0, 0, 0], [0, 0, 0], [0, 0, 0], [0.5, 0, 0], [1, 0, 0],
      [1, 0, 0], [1, 0.5, 0], [1, 1, 0], [1, 1, 0.5], [1, 1, 1]]);
  });
  test("holds each focus for sixteen beats and wraps at sixty-four", () => {
    eq([0, 15.99, 16, 31.99, 32, 47.99, 48, 63.99, 64, 80].map(
      beat => sampleProcess(beat).focusIndex,
    ), [0, 0, 1, 1, 2, 2, 3, 3, 0, 1]);
  });
});
