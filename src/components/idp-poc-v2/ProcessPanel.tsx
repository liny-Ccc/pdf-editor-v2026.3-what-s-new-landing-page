import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { animate, useMotionValue } from "framer-motion";
import { HeroStage } from "./HeroStage";
import { processScene } from "./process-scene";
import { sampleTracks, styleFromSample } from "./hero-timeline";
import type { SceneNode } from "./hero-scene";
import {
  PANEL_HOLD_S, PANEL_PAUSE_S, PANEL_PLAY_S, PANEL_RESUME_S,
  blendTowardOverview, overviewProgress, panelSeconds,
} from "./process-panel-time";
import type { OverviewTime } from "./process-panel-time";

// Classify every animated layer of the approved timeline once:
// - overview: the Overview scene, played on its own Figma pause/play time;
// - step: content inside scenes 01–04, frozen at the section's sequence time;
// - chrome: the scene containers and the window (rail pill, nav icons), which
//   move from the current step toward the overview along their own Figma curves.
type Kind = "overview" | "step" | "chrome";
const byId = new Map(processScene.nodes.map(node => [node.id, node]));
const sceneId = (prefix: string) => processScene.nodes.find(node => node.name.startsWith(prefix))?.id;
const overviewScene = sceneId("scene/Overview");
const pausedScene = byId.get(sceneId("scene/03") ?? "");
const steps = new Set(["scene/01", "scene/02", "scene/03", "scene/04"].map(sceneId));
function kindOf(node: SceneNode): Kind {
  if (node.id === overviewScene) return "overview";
  if (steps.has(node.id)) return "chrome";
  for (let parent = byId.get(node.parent); parent; parent = byId.get(parent.parent)) {
    if (parent.id === overviewScene) return "overview";
    if (steps.has(parent.id)) return "step";
  }
  return "chrome";
}
const kinds = new Map(processScene.nodes.filter(node => node.tracks).map(node => [node.id, kindOf(node)]));

/** Progress of Figma's own 03 → Overview fade, for values the pause leaves unchanged. */
function sceneFadeProgress(overview: OverviewTime): number {
  if (!overview || !pausedScene) return 0;
  const opacity = (t: number) => sampleTracks(pausedScene, t)["OPACITY"] ?? 1;
  const from = opacity(overview.phase === "in" ? PANEL_PAUSE_S : PANEL_RESUME_S);
  const to = opacity(overview.phase === "in" ? PANEL_HOLD_S : PANEL_PLAY_S);
  return overviewProgress(from, to, opacity(overview.time)) ?? 1;
}
function panelStyle(node: SceneNode, stepTime: number, overview: OverviewTime, fade: number): Record<string, string> {
  if (!node.tracks) return {};
  const kind = kinds.get(node.id);
  if (kind === "overview") return styleFromSample(node, sampleTracks(node, overview ? overview.time : stepTime));
  if (kind === "step") return styleFromSample(node, sampleTracks(node, stepTime));
  return styleFromSample(node, blendTowardOverview(t => sampleTracks(node, t), stepTime, overview, fade));
}
const PAUSED: OverviewTime = { phase: "in", time: PANEL_HOLD_S };

export function ProcessPanel({ sequenceBeat, overview, enabled }: {
  sequenceBeat: number; overview: boolean; enabled: boolean;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const stepTime = useRef(panelSeconds(sequenceBeat));
  stepTime.current = panelSeconds(sequenceBeat);
  const transition = useRef<OverviewTime>(overview ? PAUSED : null);
  const overviewTime = useMotionValue(0);
  const layers = useRef<{ node: SceneNode; element: HTMLElement | SVGElement | undefined; previous: Record<string, string> }[] | null>(null);

  // SSR, no JS and the first hydrated render: the paused overview, identical in both.
  const still = useMemo(() => {
    const t = panelSeconds(sequenceBeat);
    const initial = overview ? PAUSED : null;
    const fade = sceneFadeProgress(initial);
    return { element: <HeroStage scene={processScene} time={t} stageRef={stage} className="process-scene"
      styleAt={node => panelStyle(node, t, initial, fade)} />, t, initial, fade };
    // Rendered once; later frames are imperative writes to the animated layers.
  }, []);

  function draw() {
    const entries = layers.current ??= Array.from(
      stage.current?.querySelectorAll<HTMLElement | SVGElement>("[data-animated]") ?? [],
      element => {
        const node = byId.get(element.dataset["nodeId"] ?? "")!;
        return { node, element, previous: panelStyle(node, still.t, still.initial, still.fade) };
      });
    const fade = sceneFadeProgress(transition.current);
    for (const entry of entries) {
      for (const [property, value] of Object.entries(panelStyle(entry.node, stepTime.current, transition.current, fade))) {
        if (entry.previous[property] === value) continue;
        entry.element?.style.setProperty(property, value);
        entry.previous[property] = value;
      }
    }
  }

  // Pause eases into Figma's 03 → Overview transition (14.4 s →); play runs its
  // 18.0–18.4 s return. Reversing mid-way continues from the mirrored point.
  useEffect(() => {
    const current = transition.current;
    if (!enabled) {
      transition.current = overview ? PAUSED : null;
      draw();
      return;
    }
    let from: number, to: number, phase: "in" | "out";
    if (overview) {
      phase = "in"; to = PANEL_HOLD_S;
      from = !current ? PANEL_PAUSE_S : current.phase === "in" ? current.time
        : PANEL_PAUSE_S + Math.max(0, PANEL_RESUME_S - current.time);
    } else {
      if (!current) return;
      phase = "out"; to = PANEL_RESUME_S;
      from = current.phase === "out" ? current.time
        : PANEL_RESUME_S - Math.min(PANEL_RESUME_S - PANEL_PLAY_S, current.time - PANEL_PAUSE_S);
    }
    overviewTime.jump(from);
    transition.current = { phase, time: from };
    const unsubscribe = overviewTime.on("change", time => { transition.current = { phase, time }; draw(); });
    const playback = animate(overviewTime, to, { duration: Math.max(0, to - from), ease: "linear",
      onComplete: () => { transition.current = phase === "in" ? PAUSED : null; draw(); } });
    return () => { playback.stop(); unsubscribe(); };
  }, [overview, enabled, overviewTime]);

  // Section clock frames: step content follows the frozen-or-running sequence time.
  useLayoutEffect(() => { if (layers.current || enabled) draw(); });

  return <figure className="idp-v2-process-figure" role="img" aria-label="Foxit IDP Proof of Concept: define the use case, configure a Workflow Blueprint, test sample documents, and review validation outcomes and resolved exceptions before planning the next step.">
    {still.element}
  </figure>;
}
