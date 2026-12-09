import { describe, test } from "node:test";
import { strictEqual } from "node:assert/strict";
import { blendTowardOverview, panelSeconds } from "./process-panel-time.ts";

const round = (n: number) => Math.round(n * 1e6) / 1e6;
const near = (actual: number, expected: number) => strictEqual(round(actual), round(expected));

describe("process panel time (approved Figma timeline 75:3412)", () => {
  test("01 starts at clock beat 1, which is Figma time 0", () => {
    near(panelSeconds(1), 0);
    near(panelSeconds(8), 2.8);
  });

  test("03 runs up to the pause demo, then continues after it", () => {
    // 03 beat 5 is the Figma pause at 14.4 s; the overview hold 14.4–18.4 is skipped.
    near(panelSeconds(36.99), 14.396);
    near(panelSeconds(37), 18.4);
    near(panelSeconds(48), 22.8);
  });

  test("the 04 → 01 morph uses the end of the Figma loop", () => {
    near(panelSeconds(63.5), 29);
    near(panelSeconds(64), 29.2);
    near(panelSeconds(0.5), 29.4);
  });

  test("wraps any number of loops and never samples the pause demo", () => {
    for (let beat = 0; beat < 192; beat += 0.25) {
      const t = panelSeconds(beat);
      strictEqual(t >= 0 && t < 29.6, true);
      strictEqual(t > 14.4 && t < 18.4, false);
    }
    near(panelSeconds(64 + 8), panelSeconds(8));
  });
});

describe("blending window chrome toward the overview", () => {
  // A rail pill that moves 0 → 90 between the Figma pause (14.4) and the hold (16), returning by 18.4.
  const pill = (t: number) => ({ TRANSLATION_Y: t <= 14.4 ? 30 : t < 14.8 ? 30 + 60 * ((t - 14.4) / 0.4) : t < 18 ? 90 : t < 18.4 ? 90 - 60 * ((t - 18) / 0.4) : 30 });

  test("follows the current step when not paused", () => {
    strictEqual(blendTowardOverview(pill, 3, null, 0)["TRANSLATION_Y"], 30);
  });

  test("moves from the current step's value along the element's own Figma progress", () => {
    // From step 01 (value 30 at t 3) — halfway through the Figma pause ramp.
    near(blendTowardOverview(pill, 3, { phase: "in", time: 14.6 }, 0)["TRANSLATION_Y"] as number, 60);
    near(blendTowardOverview(pill, 3, { phase: "in", time: 16 }, 0)["TRANSLATION_Y"] as number, 90);
    near(blendTowardOverview(pill, 3, { phase: "out", time: 18.2 }, 0)["TRANSLATION_Y"] as number, 60);
    near(blendTowardOverview(pill, 3, { phase: "out", time: 18.4 }, 0)["TRANSLATION_Y"] as number, 30);
  });

  test("uses the fallback progress for a value that the Figma pause leaves unchanged", () => {
    // Scene 01's container: visible while 01 plays, hidden at the pause and the hold.
    const scene01 = (t: number) => ({ OPACITY: t < 6 ? 1 : 0 });
    strictEqual(blendTowardOverview(scene01, 3, { phase: "in", time: 14.6 }, 0.25)["OPACITY"], 0.75);
  });

  test("blends colours component-wise", () => {
    const stroke = (t: number) => ({ "strokes.0": t > 14.4 && t < 18.4 ? [0, 0, 1, 1] : [1, 0, 0, 1] });
    const value = blendTowardOverview(stroke, 3, { phase: "in", time: 16 }, 0)["strokes.0"];
    strictEqual(JSON.stringify(value), JSON.stringify([0, 0, 1, 1]));
  });
});
