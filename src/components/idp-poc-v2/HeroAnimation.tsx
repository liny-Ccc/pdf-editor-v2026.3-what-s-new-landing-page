import { useEffect, useRef } from "react";
import type { MotionValue } from "framer-motion";
import { HeroStage } from "./HeroStage";
import { desktopScene } from "./hero-scene-desktop";
import { compactScene } from "./hero-scene-compact";
import { HERO_STILL_S, heroSeconds, nodeStyleAt } from "./hero-timeline";
import type { HeroScene, SceneNode } from "./hero-scene";

interface AnimatedLayer {
  node: SceneNode;
  element: HTMLElement | SVGElement | undefined;
  previous: Record<string, string>;
}
function stageLayers(scene: HeroScene, root: HTMLDivElement | null): AnimatedLayer[] {
  // Resolve refs once. No selector queries or React rendering on each tick.
  const elements = new Map(Array.from(
    root?.querySelectorAll<HTMLElement | SVGElement>("[data-animated]") ?? [],
    element => [element.dataset['nodeId'], element],
  ));
  return scene.nodes.filter(node => node.tracks).map(node => ({
    node, element: elements.get(node.id), previous: nodeStyleAt(node, HERO_STILL_S),
  }));
}

export function HeroAnimation({ beats, enabled }: { beats: MotionValue<number>; enabled: boolean }) {
  const desktop = useRef<HTMLDivElement>(null);
  const compact = useRef<HTMLDivElement>(null);
  const layers = useRef<[AnimatedLayer[], AnimatedLayer[]] | null>(null);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 1100px)");
    // Keep the sampled values across enabled changes. Reading them back from
    // CSSOM would normalize CSS strings and cause needless hydration writes.
    const stages = layers.current ??= [
      stageLayers(desktopScene, desktop.current),
      stageLayers(compactScene, compact.current),
    ];
    function draw(time: number, all = false) {
      for (const [index,nodes] of stages.entries()) {
        if (!all && index !== (media.matches ? 1 : 0)) continue;
        for (const entry of nodes) {
          for (const [property,value] of Object.entries(nodeStyleAt(entry.node,time))) {
            if (entry.previous[property] === value) continue;
            entry.element?.style.setProperty(property,value);
            entry.previous[property] = value;
          }
        }
      }
    }
    if (!enabled) { draw(HERO_STILL_S,true); return; }
    // Subscribe without an immediate draw: SSR and the first hydrated render
    // remain the same P7 still. The first clock change starts the timeline.
    const unsubscribe = beats.on("change", value => draw(heroSeconds(value)));
    const resize = () => draw(heroSeconds(beats.get()));
    media.addEventListener("change",resize);
    return () => { unsubscribe(); media.removeEventListener("change",resize); };
  }, [beats,enabled]);
  return <figure className="idp-v2-hero-figure" role="img" aria-label="Foxit IDP carries a Brightline Supply Co. invoice from a Workflow Blueprint through field configuration, classification and extraction. A validation rule flags the total, links it to the source, and JM confirms $2,480 before the data is mapped and delivered to a business system.">
    <HeroStage scene={desktopScene} time={HERO_STILL_S} stageRef={desktop} />
    <HeroStage scene={compactScene} time={HERO_STILL_S} stageRef={compact} />
  </figure>;
}
