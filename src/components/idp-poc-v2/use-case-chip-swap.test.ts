import { test } from "node:test";
import { deepStrictEqual, strictEqual } from "node:assert/strict";
import { chipSwapAt } from "./use-case-chip-swap.ts";

// Stream row 1 (Figma 98:3710 → 98:3819): "Classifying…" becomes "Invoice" in one
// 160 ms chip-layer crossfade at scene time 800; later stages hold.
const invoice = {
  changes: { backgroundColor: ["#f0eff9", "#f0f6ff", "#f0f6ff", "#f0f6ff"], left: ["157px", "187px", "187px", "187px"] },
  events: [[800, 160], [800, 160], [800, 160]] as [number, number][],
};

test("a chip crossfades only inside its swap window", () => {
  strictEqual(chipSwapAt(invoice, 799), undefined);
  strictEqual(chipSwapAt(invoice, 960), undefined);
  strictEqual(chipSwapAt(invoice, 2400), undefined);
});

test("inside the window it reports the window and the crossfade progress", () => {
  deepStrictEqual(chipSwapAt(invoice, 800), { start: 800, end: 960, progress: 0 });
  deepStrictEqual(chipSwapAt(invoice, 880), { start: 800, end: 960, progress: 0.5 });
});

test("a chip that swaps on a later stage waits for that stage's window", () => {
  // Gate (Figma 100:4157 → 100:4219): "Needs review" becomes "Confirmed" at 1200.
  const gate = { changes: { left: ["197px", "197px", "208px", "208px"] }, events: [[1200, 160], [1200, 160], [1200, 160]] as [number, number][] };
  strictEqual(chipSwapAt(gate, 1000), undefined);
  deepStrictEqual(chipSwapAt(gate, 1240), { start: 1200, end: 1360, progress: 0.25 });
});
