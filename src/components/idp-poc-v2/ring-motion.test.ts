import { test } from "node:test";
import { strictEqual, ok } from "node:assert/strict";
import { sampleRing } from "./ring-motion.ts";

test("inner-ring pulses peak on beats 2 and 10 on every 16-beat loop", () => {
  for (const beat of [2, 10, 18, 26, 66, 74]) {
    strictEqual(sampleRing(0, beat).scale, 1.035);
    ok(sampleRing(0, beat - 0.1).scale < 1.035);
    ok(sampleRing(0, beat + 0.1).scale < 1.035);
  }
});

test("the pulse ripples outward by half a beat per ring", () => {
  for (const [index, beat] of [[0, 2], [1, 2.5], [2, 3], [3, 3.5], [4, 4], [5, 4.5]] as [number, number][]) {
    strictEqual(sampleRing(index, beat).scale, 1.035);
    strictEqual(sampleRing(index, beat + 8).scale, 1.035);
  }
});

test("reduced motion returns the SVG base state at every time", () => {
  for (const beat of [0, 2, 4.5, 10, 64]) {
    strictEqual(sampleRing(0, beat, true).scale, 0.975);
    strictEqual(sampleRing(0, beat, true).opacity, 0.4);
    strictEqual(sampleRing(5, beat, true).opacity, 0.08);
  }
});

// Peak and base values from the Figma motion export of rings 2:1125
// (get_motion_context, 2026-10-28). SVG filter σ = Figma radius / 2.
const figma = [
  { base: 0.4, peak: 1, blur: 0.35, glow: 6, glowAlpha: 0.4 },
  { base: 0.3, peak: 0.85, blur: 1.4, glow: 9, glowAlpha: 0.333333 },
  { base: 0.23, peak: 0.68, blur: 3, glow: 12, glowAlpha: 0.266667 },
  { base: 0.17, peak: 0.53, blur: 5, glow: 15, glowAlpha: 0.2 },
  { base: 0.12, peak: 0.39, blur: 8, glow: 18, glowAlpha: 0.133333 },
  { base: 0.08, peak: 0.28, blur: 11.5, glow: 21, glowAlpha: 0.0666667 },
];
const close = (actual: number, expected: number) =>
  ok(Math.abs(actual - expected) < 1e-6, `${actual} ≉ ${expected}`);

test("each ring peaks at the Figma opacity, 1.12× blur and 1.3× glow radius", () => {
  figma.forEach((ring, index) => {
    const peak = sampleRing(index, 2 + index * 0.5);
    close(peak.opacity, ring.peak);
    close(peak.blur, ring.blur * 1.12);
    close(peak.glow, ring.glow * 1.3);
    close(peak.glowAlpha, ring.glowAlpha);
  });
});

test("each pulse rises over 1.8 beats and falls over 4 beats, then holds at base", () => {
  // Figma: rise 0.72 s and fall 1.6 s, ease-in-out (symmetric, so halfway = 0.5).
  for (const peak of [2, 10, 66]) {
    close(sampleRing(0, peak - 0.9).scale, 1.005);
    close(sampleRing(0, peak + 2).scale, 1.005);
    ok(sampleRing(0, peak + 3.5).scale > 0.975);
    for (const offset of [-1.85, 4, 5, 6.15]) strictEqual(sampleRing(0, peak + offset).scale, 0.975);
  }
});

test("the loop starts from rest: every ring is at its base state on beat 0", () => {
  // Also the server render and the reduced-motion state, which both sit on beat 0.
  figma.forEach((ring, index) => {
    const start = sampleRing(index, 0);
    strictEqual(start.opacity, ring.base);
    strictEqual(start.scale, 0.975);
    strictEqual(start.blur, ring.blur);
    strictEqual(start.glow, ring.glow);
  });
});
