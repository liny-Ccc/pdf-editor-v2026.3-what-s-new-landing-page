import type { CSSProperties, Ref } from "react";
import type { HeroScene, Paint, SceneNode, TextSegment } from "./hero-scene";
import { nodeStyleAt, restingMatrix, rgba } from "./hero-timeline";

function paintColor(paint: Paint | undefined): string {
  return paint?.color ? rgba(paint.color, paint.opacity) : "transparent";
}
function color(node: SceneNode, field: "fills" | "strokes", index = 0): string {
  return `var(--hero-${field}-${index},${paintColor(node[field]?.[index])})`;
}
function gradient(paint: Paint, width: number, height: number): string {
  const [[a=1,b=0,c=0] = [],[d=0,e=1,f=0] = []] = paint.gt ?? [];
  const det = a*e-b*d;
  // Figma stores the transform from the object into gradient space; SVG uses
  // its inverse. Coordinates remain in objectBoundingBox units.
  const matrix = `${e/det} ${-d/det} ${-b/det} ${a/det} ${(b*f-e*c)/det} ${(d*c-a*f)/det}`;
  const stops = (paint.stops ?? []).map(([at=0,r=0,g=0,b=0,alpha=1]) => `<stop offset="${at}" stop-color="${rgba([r,g,b,alpha],paint.opacity)}"/>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><defs><linearGradient id="g" x1="0" y1=".5" x2="1" y2=".5" gradientTransform="matrix(${matrix})">${stops}</linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
function radius(node: SceneNode): string | undefined {
  if (node.type === "ELLIPSE") return "50%";
  if (node.radius === undefined) return undefined;
  return (Array.isArray(node.radius) ? node.radius : [node.radius]).map(n => `${n}px`).join(" ");
}
function textStyle(segment: TextSegment): CSSProperties {
  return {
    fontFamily: `"${segment.font}", sans-serif`, fontSize: segment.size, fontWeight: segment.weight,
    lineHeight: segment.lh === "AUTO" ? "normal" : segment.lh[0] === "PERCENT" ? `${segment.lh[1]}%` : `${segment.lh[1]}px`,
    letterSpacing: segment.ls ? segment.ls[0] === "PERCENT" ? `${segment.ls[1]/100}em` : `${segment.ls[1]}px` : undefined,
    color: paintColor(segment.fills?.[0]),
    textDecoration: segment.td === "UNDERLINE" ? "underline" : segment.td === "STRIKETHROUGH" ? "line-through" : undefined,
    textTransform: segment.tc === "UPPER" ? "uppercase" : segment.tc === "LOWER" ? "lowercase" : undefined,
  };
}
/** Exposed for the SSR/runtime parity check. No browser-dependent layout. */
export function nodeStaticStyle(node: SceneNode): CSSProperties {
  const style: CSSProperties = {
    position: "absolute", left: 0, top: 0, // A horizontal/vertical Figma vector has a zero geometric extent. SVG
    // needs a nonzero viewport to paint its stroke; overflow stays visible and
    // the paths, layer matrix and animation centre keep the original geometry.
    width: node.type === "VECTOR" ? node.w || 1 : node.w, height: node.type === "VECTOR" ? node.h || 1 : node.h,
    transformOrigin: "0 0", transform: restingMatrix(node),
    opacity: node.opacity, borderRadius: radius(node),
    overflow: node.clip ? "hidden" : undefined,
    boxShadow: node.effects?.map(e => `${e.type === "INNER_SHADOW" ? "inset " : ""}${e.x}px ${e.y}px ${e.r}px ${e.s}px ${rgba(e.c)}`).join(","),
  };
  if (node.type === "TEXT") {
    Object.assign(style, node.segs?.[0] ? textStyle(node.segs[0]) : {}, {
      fontVariationSettings: '"wdth" 100',
      color: `var(--hero-fills-0,${paintColor(node.segs?.[0]?.fills?.[0])})`,
      whiteSpace: node.ar === "WIDTH_AND_HEIGHT" ? "nowrap" : "pre-wrap",
      textAlign: node.ah?.toLowerCase(),
      display: node.av === "CENTER" ? "flex" : undefined,
      alignItems: node.av === "CENTER" ? "center" : undefined,
      justifyContent: node.av === "CENTER" && node.ah === "CENTER" ? "center" : undefined,
    });
  } else if (node.type !== "VECTOR") {
    const paints = node.fills ?? [];
    if (paints.length === 1 && paints[0]?.type === "SOLID") style.backgroundColor = color(node,"fills");
    else if (paints.length) {
      style.backgroundImage = paints.map((paint,i) => paint.type === "GRADIENT_LINEAR" ? gradient(paint,node.w,node.h) : `linear-gradient(${color(node,"fills",i)},${color(node,"fills",i)})`).reverse().join(",");
      style.backgroundSize = "100% 100%";
      style.backgroundRepeat = "no-repeat";
    }
  }
  return style;
}
export function nodeRenderStyle(node: SceneNode, time: number): CSSProperties {
  return { ...nodeStaticStyle(node), ...nodeStyleAt(node,time) } as CSSProperties;
}
function VectorPaths({ node }: { node: SceneNode }) {
  const stroke = node.strokes?.length ? color(node,"strokes") : "none";
  const fill = node.fills?.length ? color(node,"fills") : "none";
  const trim = !!node.tracks?.PATH_TRIM_END;
  const strokeWidth = `var(--hero-stroke-width,${typeof node.sw === "number" ? node.sw : 0}px)`;
  // var() is only reliable in CSS, not in SVG presentation attributes.
  return <>{node.paths?.map(([rule,path],i) => <path key={i} d={path} fillRule={rule === "EVENODD" ? "evenodd" : "nonzero"}
    strokeLinecap={node.cap === "ROUND" ? "round" : node.cap === "SQUARE" ? "square" : "butt"}
    strokeLinejoin={node.join === "ROUND" ? "round" : node.join === "BEVEL" ? "bevel" : "miter"}
    pathLength={trim ? 1 : undefined} style={{ fill, stroke, strokeWidth,
      strokeDasharray: trim ? "var(--hero-trim,1) 1" : node.dash?.join(" ") }} />)}</>;
}
function ShapeStroke({ node }: { node: SceneNode }) {
  const sw = typeof node.sw === "number" ? node.sw : 0;
  const width = `var(--hero-stroke-width,${sw}px)`;
  const inside = node.sa === "INSIDE";
  const clipId = `hero-stroke-${node.id.replace(/[^0-9a-z]/gi,"-")}`;
  const r = typeof node.radius === "number" ? node.radius : 0;
  const shape = (props: Record<string,unknown>) => node.type === "ELLIPSE"
    ? <ellipse cx={node.w/2} cy={node.h/2} rx={node.w/2} ry={node.h/2} {...props} />
    : <rect width={node.w} height={node.h} rx={r} {...props} />;
  return <svg className="hero-scene-paint" width={node.w} height={node.h} overflow="visible">
    {inside && <clipPath id={clipId}>{shape({})}</clipPath>}
    {shape({ clipPath: inside ? `url(#${clipId})` : undefined, style: { fill: "none", stroke: color(node,"strokes"),
      strokeWidth: inside ? `calc(2 * ${width})` : width, strokeDasharray: node.dash?.join(" ") } })}
  </svg>;
}
export function HeroStage({ scene, time, stageRef, className, styleAt }: {
  scene: HeroScene; time: number; stageRef?: Ref<HTMLDivElement>;
  /** Replaces the hero's desktop/compact variant class. */
  className?: string;
  /** Replaces sampling every node at one `time` (the process panel composes several). */
  styleAt?: (node: SceneNode) => Record<string, string>;
}) {
  const children = new Map<string,SceneNode[]>();
  for (const node of scene.nodes) {
    const siblings = children.get(node.parent) ?? [];
    siblings.push(node); children.set(node.parent,siblings);
  }
  function render(node: SceneNode) {
    const style = styleAt ? { ...nodeStaticStyle(node), ...styleAt(node) } as CSSProperties : nodeRenderStyle(node,time);
    const props = { "data-node-id": node.id, "data-node-name": node.name, "data-animated": node.tracks ? "" : undefined, style };
    const nested = children.get(node.id)?.map(render);
    if (node.type === "VECTOR") return <svg key={node.id} {...props} width={node.w || 1} height={node.h || 1} viewBox={`0 0 ${node.w || 1} ${node.h || 1}`} overflow="visible"><VectorPaths node={node} />{nested}</svg>;
    return <div key={node.id} {...props}>
      {node.type === "TEXT" && (node.segs?.length === 1 ? node.text : node.segs?.map((s,i) => <span key={i} style={textStyle(s)}>{node.text?.slice(s.s,s.e)}</span>))}
      {nested}
      {node.type !== "TEXT" && node.strokes?.length ? <ShapeStroke node={node} /> : null}
    </div>;
  }
  return <div ref={stageRef} className={`hero-scene ${className ?? `hero-scene-${scene.w === 600 ? "desktop" : "compact"}`}`} aria-hidden="true"
    data-scene-id={scene.id} style={{ width: scene.w, height: scene.h, overflow: scene.clip ? "hidden" : undefined }}>
    {children.get(scene.id)?.map(render)}
  </div>;
}
