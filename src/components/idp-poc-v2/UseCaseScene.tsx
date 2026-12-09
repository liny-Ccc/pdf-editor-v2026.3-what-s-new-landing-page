import { createElement, Fragment } from "react";
import type { CSSProperties, ReactNode } from "react";
import { cubicBezier, interpolate } from "framer-motion";
import { useCaseScenes } from "./use-case-scenes";
import { SCENE_MS } from "./use-case-timeline";
import { chipSwapAt } from "./use-case-chip-swap";

type EventWindow = [start: number, duration: number];
type Blend = { from: string; to: string; progress: number };
export interface UseCaseLayer {
  tag: string; name: string; id: string;
  style: CSSProperties & { [key: `--${string}`]: string };
  asset?: string; text?: string; children?: UseCaseLayer[];
  changes?: Record<string, (string | number | null)[]>;
  /** Values come from Figma variants; these event offsets come from its motion sheet. */
  events?: EventWindow[];
  easing?: "ease-in-out";
  pop?: [start: number, duration: number, scale: number];
  fly?: EventWindow;
  typing?: EventWindow;
}
const easeInOut = cubicBezier(0.65, 0, 0.35, 1);
const mixers = new Map<string, (progress: number) => string | number>();
function mixValue(from: string | number, to: string | number, progress: number) {
  const key = JSON.stringify([from, to]);
  let mix = mixers.get(key);
  if (!mix) { mix = interpolate([0, 1], [from, to]); mixers.set(key, mix); }
  return mix(progress);
}
const progressAt = (time: number, [start, duration]: EventWindow) => Math.max(0, Math.min(1, (time - start) / duration));
function popScale([start, duration, from]: [number, number, number], time: number) {
  const p = progressAt(time, [start, duration]);
  if (time < start || p >= 1) return undefined;
  return from === 0.8 ? from + p * (1 - from)
    : p < 0.65 ? from + p / 0.65 * 0.14 : 1.04 - (p - 0.65) / 0.35 * 0.04;
}

export function UseCaseScene({ scene, time = SCENE_MS }: { scene: number; time?: number }) {
  /** Samples a layer at `at`; `overlay` fades and scales one half of a chip crossfade. */
  function render(layer: UseCaseLayer, key: number, at = time, overlay?: { opacity: number; scale?: number }): ReactNode {
    const swap = !overlay && layer.name === "chip" && at < SCENE_MS ? chipSwapAt(layer, at) : undefined;
    if (swap) {
      // Crossfade on the chip layer: the outgoing and incoming Figma variants
      // overlap, each whole, at its own position and hugged width.
      const scale = layer.pop && popScale(layer.pop, at);
      return <Fragment key={key}>
        {render(layer, 0, swap.start - 0.001, { opacity: 1 - swap.progress })}
        {render(layer, 1, swap.end, { opacity: swap.progress, ...(scale ? { scale } : {}) })}
      </Fragment>;
    }
    const style: Record<string, unknown> = { ...layer.style };
    let text = layer.text;
    let asset = layer.asset;
    let textBlend: Blend | undefined;
    let assetBlend: Blend | undefined;
    if (at < SCENE_MS) {
      for (const [property, values] of Object.entries(layer.changes ?? {})) {
        let value = values[0];
        for (let step = 0; step < 3; step++) {
          const from = values[step], to = values[step + 1];
          if (from === to) continue;
          const event = layer.events![step]!;
          if (at < event[0]) break;
          const progress = progressAt(at, event);
          if (property === "text" || property === "asset") {
            value = to;
            if (progress < 1) {
              const blend = { from: String(from), to: String(to), progress };
              if (property === "text") textBlend = blend;
              else assetBlend = blend;
            }
          } else {
            value = from == null || to == null ? progress < 0.5 ? from : to
              : mixValue(from, to, layer.easing === "ease-in-out" ? easeInOut(progress) : 1 - (1 - progress) ** 3);
          }
          if (progress < 1) break;
        }
        if (property === "text") text = String(value ?? "");
        else if (property === "asset") asset = String(value ?? "");
        else style[property] = value ?? undefined;
      }
      if (layer.name === "shimmer") style["transform"] = `translateX(${(at % 400) / 400 * 100 - 30}px)`;
      if (layer.name === "page/scan") style["opacity"] = at < 400 ? 1 : 0;
      if (layer.fly) {
        const p = progressAt(at, layer.fly);
        style["transform"] = `translate(${(1 - p) * -45}px,${(1 - p) * -8}px)`;
      }
      if (layer.typing) {
        const p = progressAt(at, layer.typing);
        text = layer.text?.slice(0, Math.floor(p * layer.text.length));
        textBlend = undefined;
      }
      const scale = layer.pop && popScale(layer.pop, at);
      if (scale) style["transform"] = `scale(${scale})`;
    }
    if (overlay) {
      style["opacity"] = overlay.opacity;
      if (overlay.scale) style["transform"] = `scale(${overlay.scale})`;
    }
    const props = { style, "data-uc-layer": layer.name || undefined };
    if (layer.tag === "img") {
      // A single persistent icon slot. Only differing approved asset variants
      // overlap inside it during a crossfade; the window and scene never unmount.
      const variants = [...new Set(layer.changes?.["asset"]?.map(String) ?? [asset!])];
      return <span key={key} {...props}>{variants.map(src => <img key={src} src={src} alt="" draggable={false}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block",
          opacity: assetBlend ? src === assetBlend.from ? 1 - assetBlend.progress : src === assetBlend.to ? assetBlend.progress : 0 : src === asset ? 1 : 0 }} />)}</span>;
    }
    const content = textBlend ? <>
      <span style={{ position: "absolute", opacity: 1 - textBlend.progress }}>{textBlend.from}</span>
      <span style={{ opacity: textBlend.progress }}>{textBlend.to}</span>
    </> : text;
    return createElement(layer.tag, { ...props, key }, layer.children?.map((child, index) => render(child, index, at)) ?? content);
  }
  return <div className="idp-v2-usecase-scene" aria-hidden="true" data-scene={scene}>
    {useCaseScenes[scene] && render(useCaseScenes[scene], 0)}
  </div>;
}
