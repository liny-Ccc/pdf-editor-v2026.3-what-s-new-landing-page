import { test } from "node:test";
import { strictEqual, deepStrictEqual, ok, throws } from "node:assert/strict";
import { HERO_LOOP_S, HERO_STILL_S, heroSeconds, cubicBezier, valueAt, nodeStyleAt } from "./hero-timeline.ts";
import { desktopScene } from "./hero-scene-desktop.ts";
import { compactScene } from "./hero-scene-compact.ts";
import type { Track } from "./hero-scene.ts";

// Verbatim motion.dev excerpts from rework-c/motion-{desktop,compact}.json.
// Embedded so this unit test also runs after the v2 module reaches Lovable.
const motionFixtures = {"desktop":[{"nodeId":"4771:16757","code":"<motion.div initial={{ y: 0, }} animate={{ y: [0, 0, -28, -28, 28, 28, 56, 56, 0, 0], }} transition={{ y: { duration: 24, times: [0, 0.25, 0.2646, 0.5, 0.5167, 0.75, 0.7667, 0.9708, 0.9896, 1], ease: [\"linear\", [0.65, 0, 0.35, 1], \"linear\", [0.65, 0, 0.35, 1], \"linear\", [0.65, 0, 0.35, 1], \"linear\", [0.65, 0, 0.35, 1], \"linear\"], repeat: Infinity }, }} />"},{"nodeId":"4771:16773","code":"<motion.div initial={{ opacity: 0, }} animate={{ opacity: [0, 0, 1, 1, 0, 0], }} transition={{ opacity: { duration: 24, times: [0, 0.8167, 0.825, 0.9708, 0.9833, 1], ease: [\"linear\", [0.22, 1, 0.36, 1], \"linear\", [0.22, 1, 0.36, 1], \"linear\"], repeat: Infinity }, }} />"},{"nodeId":"4771:16784","code":"<motion.div initial={{ opacity: 1, }} animate={{ opacity: [1, 1, 0, 0, 1, 1], }} transition={{ opacity: { duration: 24, times: [0, 0.0813, 0.0938, 0.9708, 0.9854, 1], ease: [\"linear\", [0.22, 1, 0.36, 1], \"linear\", [0.22, 1, 0.36, 1], \"linear\"], repeat: Infinity }, }} />"},{"nodeId":"4771:16793","code":"<motion.div initial={{ opacity: 0, y: 0, }} animate={{ opacity: [0, 0, 1, 1, 0, 0, 1, 1, 0, 0], y: [0, 0, -20, -20, 0, 0], }} transition={{ opacity: { duration: 24, times: [0, 0.0813, 0.0938, 0.375, 0.3842, 0.9, 0.9167, 0.9708, 0.9854, 1], ease: [\"linear\", [0.22, 1, 0.36, 1], \"linear\", [0.22, 1, 0.36, 1], \"linear\", [0.22, 1, 0.36, 1], \"linear\", [0.22, 1, 0.36, 1], \"linear\"], repeat: Infinity }, y: { duration: 24, times: [0, 0.375, 0.3875, 0.9, 0.9167, 1], ease: [\"linear\", [0.65, 0, 0.35, 1], \"linear\", [0.22, 1, 0.36, 1], \"linear\"], repeat: Infinity }, }} />"},{"nodeId":"4771:16802","code":"<motion.div initial={{ opacity: 0, y: 0, }} animate={{ opacity: [0, 0, 1, 1, 0, 0, 1, 1, 0, 0], y: [0, 0, -20, -20, 0, 0], }} transition={{ opacity: { duration: 24, times: [0, 0.0979, 0.1083, 0.375, 0.3842, 0.9, 0.9167, 0.9708, 0.9833, 1], ease: [\"linear\", [0.22, 1, 0.36, 1], \"linear\", [0.22, 1, 0.36, 1], \"linear\", [0.22, 1, 0.36, 1], \"linear\", [0.22, 1, 0.36, 1], \"linear\"], repeat: Infinity }, y: { duration: 24, times: [0, 0.375, 0.3875, 0.9, 0.9167, 1], ease: [\"linear\", [0.65, 0, 0.35, 1], \"linear\", [0.22, 1, 0.36, 1], \"linear\"], repeat: Infinity }, }} />"},{"nodeId":"4771:16803","code":"<motion.div initial={{ opacity: 0, scaleX: 1, scaleY: 1, y: 0, }} animate={{ opacity: [0, 0, 1, 1, 0, 0, 1, 1, 0, 0], scaleX: [1, 1, 0.9, 1, 1], scaleY: [1, 1, 0.9, 1, 1], y: [0, 0, -20, -20, 0, 0], }} transition={{ opacity: { duration: 24, times: [0, 0.1479, 0.1554, 0.375, 0.3842, 0.9, 0.9167, 0.9708, 0.9833, 1], ease: [\"linear\", [0.22, 1, 0.36, 1], \"linear\", [0.22, 1, 0.36, 1], \"linear\", [0.22, 1, 0.36, 1], \"linear\", [0.22, 1, 0.36, 1], \"linear\"], repeat: Infinity }, scaleX: { duration: 24, times: [0, 0.1478, 0.1479, 0.1588, 1], ease: [\"linear\", \"linear\", [0.45, 1.45, 0.8, 1], \"linear\"], repeat: Infinity }, scaleY: { duration: 24, times: [0, 0.1478, 0.1479, 0.1588, 1], ease: [\"linear\", \"linear\", [0.45, 1.45, 0.8, 1], \"linear\"], repeat: Infinity }, y: { duration: 24, times: [0, 0.375, 0.3875, 0.9, 0.9167, 1], ease: [\"linear\", [0.65, 0, 0.35, 1], \"linear\", [0.22, 1, 0.36, 1], \"linear\"], repeat: Infinity }, }} />"},{"nodeId":"4781:17008","code":"<motion.div initial={{ x: -64, }} animate={{ x: [-64, -64, 87, -64, 87, 87], }} transition={{ x: { duration: 24, times: [0, 0.3063, 0.325, 0.3438, 0.3625, 1], ease: [\"linear\", [0.65, 0, 0.35, 1], [0.65, 0, 0.35, 1], [0.65, 0, 0.35, 1], \"linear\"], repeat: Infinity }, }} />"},{"nodeId":"4771:17297","code":"<motion.div initial={{ opacity: 0, rotate: 8, x: 60, y: 0, }} animate={{ opacity: [0, 0, 1, 1, 0, 0], rotate: [8, 8, 4, 4, 0, 0, 8, 8], x: [60, 60, 0, 0, -246, -246, 60, 60], y: [0, 0, 34, 34, 0, 0], }} transition={{ opacity: { duration: 24, times: [0, 0.2583, 0.2708, 0.3, 0.3208, 1], ease: [\"linear\", [0.22, 1, 0.36, 1], \"linear\", [0.65, 0, 0.35, 1], \"linear\"], repeat: Infinity }, rotate: { duration: 24, times: [0, 0.2583, 0.2833, 0.3, 0.3208, 0.3291, 0.3292, 1], ease: [\"linear\", [0.22, 1, 0.36, 1], \"linear\", [0.65, 0, 0.35, 1], \"linear\", \"linear\", \"linear\"], repeat: Infinity }, x: { duration: 24, times: [0, 0.2583, 0.2833, 0.3, 0.3208, 0.3291, 0.3292, 1], ease: [\"linear\", [0.22, 1, 0.36, 1], \"linear\", [0.65, 0, 0.35, 1], \"linear\", \"linear\", \"linear\"], repeat: Infinity }, y: { duration: 24, times: [0, 0.3, 0.3208, 0.3291, 0.3292, 1], ease: [\"linear\", [0.65, 0, 0.35, 1], \"linear\", \"linear\", \"linear\"], repeat: Infinity }, }} />"},{"nodeId":"4771:17308","code":"<motion.div initial={{ opacity: 0, scaleX: 0.96, scaleY: 0.96, y: 12, }} animate={{ opacity: [0, 0, 1, 1, 0, 0], scaleX: [0.96, 0.96, 1, 1], scaleY: [0.96, 0.96, 1, 1], y: [12, 12, 0, 0], }} transition={{ opacity: { duration: 24, times: [0, 0.625, 0.6375, 0.6917, 0.7, 1], ease: [\"linear\", [0.22, 1, 0.36, 1], \"linear\", [0.22, 1, 0.36, 1], \"linear\"], repeat: Infinity }, scaleX: { duration: 24, times: [0, 0.625, 0.6375, 1], ease: [\"linear\", [0.22, 1, 0.36, 1], \"linear\"], repeat: Infinity }, scaleY: { duration: 24, times: [0, 0.625, 0.6375, 1], ease: [\"linear\", [0.22, 1, 0.36, 1], \"linear\"], repeat: Infinity }, y: { duration: 24, times: [0, 0.625, 0.6375, 1], ease: [\"linear\", [0.22, 1, 0.36, 1], \"linear\"], repeat: Infinity }, }} />"}],"compact":[{"nodeId":"4786:16875","code":"<motion.div initial={{ y: 0, }} animate={{ y: [0, 0, -32, -32, 32, 32, 64, 64, 0, 0], }} transition={{ y: { duration: 24, times: [0, 0.25, 0.2646, 0.5, 0.5167, 0.75, 0.7667, 0.9708, 0.9896, 1], ease: [\"linear\", [0.65, 0, 0.35, 1], \"linear\", [0.65, 0, 0.35, 1], \"linear\", [0.65, 0, 0.35, 1], \"linear\", [0.65, 0, 0.35, 1], \"linear\"], repeat: Infinity }, }} />"},{"nodeId":"4786:16904","code":"<motion.div initial={{ opacity: 0, scaleX: 1, scaleY: 1, }} animate={{ opacity: [0, 0, 1, 1, 0, 0], scaleX: [1, 1, 0.5, 1, 1], scaleY: [1, 1, 0.5, 1, 1], }} transition={{ opacity: { duration: 24, times: [0, 0.8167, 0.825, 0.9708, 0.9833, 1], ease: [\"linear\", [0.22, 1, 0.36, 1], \"linear\", [0.22, 1, 0.36, 1], \"linear\"], repeat: Infinity }, scaleX: { duration: 24, times: [0, 0.8166, 0.8167, 0.8267, 1], ease: [\"linear\", \"linear\", [0.45, 1.45, 0.8, 1], \"linear\"], repeat: Infinity }, scaleY: { duration: 24, times: [0, 0.8166, 0.8167, 0.8267, 1], ease: [\"linear\", \"linear\", [0.45, 1.45, 0.8, 1], \"linear\"], repeat: Infinity }, }} />"},{"nodeId":"4786:16915","code":"<motion.div initial={{ opacity: 1, }} animate={{ opacity: [1, 1, 0, 0, 1, 1], }} transition={{ opacity: { duration: 24, times: [0, 0.0813, 0.0938, 0.9708, 0.9854, 1], ease: [\"linear\", [0.22, 1, 0.36, 1], \"linear\", [0.22, 1, 0.36, 1], \"linear\"], repeat: Infinity }, }} />"},{"nodeId":"4786:16933","code":"<motion.div initial={{ opacity: 0, y: 0, }} animate={{ opacity: [0, 0, 1, 1, 0, 0, 1, 1, 0, 0], y: [0, 0, -20, -20, 0, 0], }} transition={{ opacity: { duration: 24, times: [0, 0.0813, 0.0938, 0.375, 0.3842, 0.9, 0.9167, 0.9708, 0.9854, 1], ease: [\"linear\", [0.22, 1, 0.36, 1], \"linear\", [0.22, 1, 0.36, 1], \"linear\", [0.22, 1, 0.36, 1], \"linear\", [0.22, 1, 0.36, 1], \"linear\"], repeat: Infinity }, y: { duration: 24, times: [0, 0.375, 0.3875, 0.9, 0.9167, 1], ease: [\"linear\", [0.65, 0, 0.35, 1], \"linear\", [0.22, 1, 0.36, 1], \"linear\"], repeat: Infinity }, }} />"},{"nodeId":"4786:16942","code":"<motion.div initial={{ opacity: 0, scaleX: 1, scaleY: 1, y: 0, }} animate={{ opacity: [0, 0, 1, 1, 0, 0, 1, 1, 0, 0], scaleX: [1, 1, 0.9, 1, 1], scaleY: [1, 1, 0.9, 1, 1], y: [0, 0, -20, -20, 0, 0], }} transition={{ opacity: { duration: 24, times: [0, 0.1479, 0.1554, 0.375, 0.3842, 0.9, 0.9167, 0.9708, 0.9833, 1], ease: [\"linear\", [0.22, 1, 0.36, 1], \"linear\", [0.22, 1, 0.36, 1], \"linear\", [0.22, 1, 0.36, 1], \"linear\", [0.22, 1, 0.36, 1], \"linear\"], repeat: Infinity }, scaleX: { duration: 24, times: [0, 0.1478, 0.1479, 0.1588, 1], ease: [\"linear\", \"linear\", [0.45, 1.45, 0.8, 1], \"linear\"], repeat: Infinity }, scaleY: { duration: 24, times: [0, 0.1478, 0.1479, 0.1588, 1], ease: [\"linear\", \"linear\", [0.45, 1.45, 0.8, 1], \"linear\"], repeat: Infinity }, y: { duration: 24, times: [0, 0.375, 0.3875, 0.9, 0.9167, 1], ease: [\"linear\", [0.65, 0, 0.35, 1], \"linear\", [0.22, 1, 0.36, 1], \"linear\"], repeat: Infinity }, }} />"},{"nodeId":"4786:16944","code":"<motion.div initial={{ opacity: 0, scaleX: 1, scaleY: 1, y: 0, }} animate={{ opacity: [0, 0, 1, 1, 0, 0, 1, 1, 0, 0], scaleX: [1, 1, 0.9, 1, 1], scaleY: [1, 1, 0.9, 1, 1], y: [0, 0, -20, -20, 0, 0], }} transition={{ opacity: { duration: 24, times: [0, 0.1646, 0.1721, 0.375, 0.3842, 0.9, 0.9167, 0.9708, 0.9833, 1], ease: [\"linear\", [0.22, 1, 0.36, 1], \"linear\", [0.22, 1, 0.36, 1], \"linear\", [0.22, 1, 0.36, 1], \"linear\", [0.22, 1, 0.36, 1], \"linear\"], repeat: Infinity }, scaleX: { duration: 24, times: [0, 0.1645, 0.1646, 0.1754, 1], ease: [\"linear\", \"linear\", [0.45, 1.45, 0.8, 1], \"linear\"], repeat: Infinity }, scaleY: { duration: 24, times: [0, 0.1645, 0.1646, 0.1754, 1], ease: [\"linear\", \"linear\", [0.45, 1.45, 0.8, 1], \"linear\"], repeat: Infinity }, y: { duration: 24, times: [0, 0.375, 0.3875, 0.9, 0.9167, 1], ease: [\"linear\", [0.65, 0, 0.35, 1], \"linear\", [0.22, 1, 0.36, 1], \"linear\"], repeat: Infinity }, }} />"},{"nodeId":"4786:17057","code":"<motion.div initial={{ x: -64, }} animate={{ x: [-64, -64, 87, -64, 87, 87], }} transition={{ x: { duration: 24, times: [0, 0.3063, 0.325, 0.3438, 0.3625, 1], ease: [\"linear\", [0.65, 0, 0.35, 1], [0.65, 0, 0.35, 1], [0.65, 0, 0.35, 1], \"linear\"], repeat: Infinity }, }} />"},{"nodeId":"4786:17252","code":"<motion.div initial={{ opacity: 0, rotate: 8, x: 40, }} animate={{ opacity: [0, 0, 1, 1, 0, 0], rotate: [8, 8, 4, 4, 0, 0, 8, 8], x: [40, 40, 0, 0, -128, -128, 40, 40], }} transition={{ opacity: { duration: 24, times: [0, 0.2583, 0.2708, 0.3, 0.3208, 1], ease: [\"linear\", [0.22, 1, 0.36, 1], \"linear\", [0.65, 0, 0.35, 1], \"linear\"], repeat: Infinity }, rotate: { duration: 24, times: [0, 0.2583, 0.2833, 0.3, 0.3208, 0.3291, 0.3292, 1], ease: [\"linear\", [0.22, 1, 0.36, 1], \"linear\", [0.65, 0, 0.35, 1], \"linear\", \"linear\", \"linear\"], repeat: Infinity }, x: { duration: 24, times: [0, 0.2583, 0.2833, 0.3, 0.3208, 0.3291, 0.3292, 1], ease: [\"linear\", [0.22, 1, 0.36, 1], \"linear\", [0.65, 0, 0.35, 1], \"linear\", \"linear\", \"linear\"], repeat: Infinity }, }} />"},{"nodeId":"4786:17263","code":"<motion.div initial={{ opacity: 0, scaleX: 0.96, scaleY: 0.96, y: 12, }} animate={{ opacity: [0, 0, 1, 1, 0, 0], scaleX: [0.96, 0.96, 1, 1], scaleY: [0.96, 0.96, 1, 1], y: [12, 12, 0, 0], }} transition={{ opacity: { duration: 24, times: [0, 0.6292, 0.6417, 0.6917, 0.7, 1], ease: [\"linear\", [0.22, 1, 0.36, 1], \"linear\", [0.22, 1, 0.36, 1], \"linear\"], repeat: Infinity }, scaleX: { duration: 24, times: [0, 0.6292, 0.6417, 1], ease: [\"linear\", [0.22, 1, 0.36, 1], \"linear\"], repeat: Infinity }, scaleY: { duration: 24, times: [0, 0.6292, 0.6417, 1], ease: [\"linear\", [0.22, 1, 0.36, 1], \"linear\"], repeat: Infinity }, y: { duration: 24, times: [0, 0.6292, 0.6417, 1], ease: [\"linear\", [0.22, 1, 0.36, 1], \"linear\"], repeat: Infinity }, }} />"}]};

const scenes = [desktopScene, compactScene];
const tracks = scenes.flatMap((scene) => scene.nodes.flatMap((node) => Object.entries(node.tracks ?? {}).flatMap(([field, value]) => {
  return (Array.isArray(value) ? [value] : Object.values(value)).map((track) => ({ scene, node, field, track: track as Track }));
})));

test("24 second loop starts at P7 and wraps in both directions", () => {
  strictEqual(HERO_LOOP_S, 24);
  strictEqual(heroSeconds(0), HERO_STILL_S);
  strictEqual(heroSeconds(60), HERO_STILL_S);
  strictEqual(heroSeconds(-60), HERO_STILL_S);
  strictEqual(heroSeconds(10), (HERO_STILL_S + 4) % 24);
});
test("every generated track is sorted, in range and closes exactly", () => {
  for (const { node, field, track } of tracks) {
    let previous = -1;
    for (const [time] of track) {
      ok(time >= previous && time >= 0 && time <= 24, `${node.id} ${field} ${time}`);
      previous = time;
    }
    deepStrictEqual(valueAt(track, 0), valueAt(track, 24), `${node.id} ${field}`);
  }
});
test("bezier solver, overshoot, destination easing and boundary holds", () => {
  for (const x of [0, 0.1, 0.5, 0.9, 1]) ok(Math.abs(cubicBezier(x, [0, 0, 1, 1]) - x) < 1e-7);
  ok(Math.abs(cubicBezier(0.5, [0.5, 0, 0.5, 1]) - 0.5) < 1e-7);
  ok(Math.abs(cubicBezier(0.25, [0, 0, 1, 1]) - 0.25) < 1e-7);
  ok(cubicBezier(0.7, [0.45, 1.45, 0.8, 1]) > 1);
  ok(Math.abs(cubicBezier(0.3425, [0.22, 1, 0.36, 1]) - 0.875) < 1e-7);
  ok(Math.abs(cubicBezier(0.59375, [0.45, 1.45, 0.8, 1]) - 1.04375) < 1e-7);
  throws(() => valueAt([[0,0,"LINEAR"],[1,1,{type:"spring",spring:{}}]],0.5), /Unsupported easing/);
  const linear: Track = [[1, 2, "HOLD"], [3, 6, "LINEAR"], [4, 9, "HOLD"]];
  strictEqual(valueAt(linear, 0), 2);
  strictEqual(valueAt(linear, 2), 4);
  strictEqual(valueAt(linear, 3.99), 6);
  strictEqual(valueAt(linear, 4), 9);
  strictEqual(valueAt(linear, 10), 9);
  deepStrictEqual(valueAt([[0, [0, 0.5, 1, 0], "LINEAR"], [2, [1, 0, 0, 1], "LINEAR"]], 1), [0.5, 0.25, 0.5, 0.5]);
  strictEqual(valueAt([[0, 0, "LINEAR"], [1, 10, { type: "curve", bz: [0.5, 0, 0.5, 1] }]], 0.5), 5);
});
test("P7 still holds every field across ±50 ms and keeps all animated styles", () => {
  ok(HERO_STILL_S >= 20 && HERO_STILL_S <= 20.6);
  for (const { node, field, track } of tracks) {
    deepStrictEqual(valueAt(track, HERO_STILL_S - 0.05), valueAt(track, HERO_STILL_S + 0.05), `${node.id} ${field}`);
    deepStrictEqual(nodeStyleAt(node, HERO_STILL_S - 0.05), nodeStyleAt(node, HERO_STILL_S + 0.05));
  }
});
test("motion.dev snippet times and values independently cross-check 5+ nodes in each scene", () => {
  for (const scene of scenes) {
    const source = scene.w === 600 ? "desktop" : "compact";
    const motion = motionFixtures[source];
    let checked = 0;
    for (const entry of motion) {
      const snippet: string = entry.code;
      // Numeric x/y/opacity snippets are executable JS object literals, never run as code here.
      const values = snippet.match(/animate=\{\{\s*(x|y|opacity):\s*(\[[\d.,\s-]+\])/);
      const times = snippet.match(/times:\s*(\[[\d.,\s]+\])/);
      if (!values || !times) continue;
      const node = scene.nodes.find((n) => n.id === entry.nodeId)!;
      const field = ({ x: "TRANSLATION_X", y: "TRANSLATION_Y", opacity: "OPACITY" } as const)[values[1] as "x" | "y" | "opacity"];
      const track = node.tracks?.[field] as Track;
      const expected: number[] = JSON.parse(values[2]!);
      const seconds: number[] = JSON.parse(times[1]!);
      for (let i = 0; i < seconds.length; i++) {
        // Snippet normalized times have only four decimals; snap back to the exact
        // source keyframe within their 1.2 ms rounding error before sampling.
        const approximate = seconds[i]! * 24;
        const exact = track.find(([t]) => Math.abs(t - approximate) <= 0.00121)?.[0] ?? approximate;
        // The cohort snippet pads latent tracks to 24 with their last value.
        // Our invisible HOLD reset is the only intentional boundary addition.
        const sampleTime = exact === 24 && track.at(-1)?.[2] === "HOLD" ? 24 - 1e-8 : exact;
        ok(Math.abs((valueAt(track, sampleTime) as number) - expected[i]!) < 0.0001, `${source} ${node.id} ${field} ${exact}`);
      }
      checked++;
    }
    ok(checked >= 5, `${source}: ${checked} snippet nodes`);
  }
});

test("transform tracks compose around the layer centre in its parent's space", () => {
  const node = {id:"test",name:"test",type:"RECTANGLE",parent:"root",m:[1,0,10,0,1,20] as [number,number,number,number,number,number],w:40,h:20,tracks:{
    TRANSLATION_X:[[0,3,"LINEAR"]] as Track, SCALE_XY:[[0,[2,2],"LINEAR"]] as Track, ROTATION:[[0,90,"LINEAR"]] as Track,
    OPACITY:[[0,0.5,"LINEAR"]] as Track, STROKE_WEIGHT:[[0,1,"LINEAR"]] as Track,
    fills:{0:[[0,[.145,.4,.784,1],"LINEAR"]] as Track},
  }};
  const style = nodeStyleAt(node,0);
  strictEqual(style['transform'],"translate(3px,0px) matrix(1,0,0,1,10,20) translate(20px,10px) rotate(-90deg) scale(2,2) translate(-20px,-10px)");
  strictEqual(style['opacity'],"0.5");
  strictEqual(style["--hero-stroke-width"],"1px");
  strictEqual(style["--hero-fills-0"],"rgba(36.974999999999994,102,199.92000000000002,1)");
});


test("generated scenes use only the track fields nodeStyleAt renders", () => {
  const supported = new Set(["TRANSLATION_X","TRANSLATION_Y","SCALE_X","SCALE_Y","SCALE_XY","ROTATION","OPACITY","STROKE_WEIGHT","PATH_TRIM_END","fills","strokes"]);
  for (const scene of [desktopScene, compactScene]) {
    for (const node of scene.nodes) {
      for (const field of Object.keys(node.tracks ?? {})) ok(supported.has(field), `${scene.id} ${node.id} ${field}`);
    }
  }
});

// Animated paints are CSS custom properties, which inherit. That is safe only
// while no animated-paint layer has a painted descendant; a regenerated scene
// that breaks this needs per-layer resets.
test("no animated-paint layer has a painted descendant", () => {
  for (const scene of [desktopScene, compactScene]) {
    const children = new Map<string, typeof scene.nodes>();
    for (const node of scene.nodes) children.set(node.parent, [...(children.get(node.parent) ?? []), node]);
    const descendants = (id: string): typeof scene.nodes => (children.get(id) ?? []).flatMap((child) => [child, ...descendants(child.id)]);
    for (const node of scene.nodes) {
      const tracks = node.tracks ?? {};
      if (!(tracks.fills || tracks.strokes || tracks.STROKE_WEIGHT || tracks.PATH_TRIM_END)) continue;
      const painted = descendants(node.id).filter((child) => child.fills || child.strokes || child.type === "TEXT" || child.type === "VECTOR");
      strictEqual(painted.length, 0, `${scene.id} ${node.id} ${node.name}`);
    }
  }
});

// The loop wraps from just before 24 s to 0 s. Wherever a field's value jumps
// there, the layer (with its ancestors) must be fully transparent on both sides.
test("every value jump at the loop wrap is invisible", () => {
  const before = HERO_LOOP_S - 1e-6;
  for (const scene of [desktopScene, compactScene]) {
    const byId = new Map(scene.nodes.map((node) => [node.id, node]));
    const opacityAt = (id: string, t: number): number => {
      const node = byId.get(id);
      if (!node) return 1;
      const own = node.tracks?.OPACITY ? valueAt(node.tracks.OPACITY, t) as number : node.opacity ?? 1;
      return own * opacityAt(node.parent, t);
    };
    for (const node of scene.nodes) {
      const tracks = node.tracks ?? {};
      const fields = Object.entries(tracks).flatMap(([field, value]) =>
        Array.isArray(value) ? [[field, value as Track] as const] : Object.entries(value).map(([i, track]) => [`${field}.${i}`, track as Track] as const));
      for (const [field, track] of fields) {
        if (JSON.stringify(valueAt(track, before)) === JSON.stringify(valueAt(track, 0))) continue;
        strictEqual(opacityAt(node.id, before), 0, `${scene.id} ${node.id} ${node.name} ${field} before wrap`);
        strictEqual(opacityAt(node.id, 0), 0, `${scene.id} ${node.id} ${node.name} ${field} after wrap`);
      }
    }
  }
});
