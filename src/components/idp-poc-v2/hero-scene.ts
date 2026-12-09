/** Small, serializable subset of the approved Figma scene graph. */
export type Matrix = [number, number, number, number, number, number];
export type Color = number[];
export type Easing = "LINEAR" | "HOLD" | number[] | { type: string; bz?: number[]; spring?: unknown };
export type TrackValue = number | number[];
export type Track = [number, TrackValue, Easing][];
export type Tracks = Partial<Record<"TRANSLATION_X" | "TRANSLATION_Y" | "SCALE_X" | "SCALE_Y" | "SCALE_XY" | "ROTATION" | "OPACITY" | "WIDTH" | "HEIGHT" | "STROKE_WEIGHT" | "PATH_TRIM_END", Track>> & {
  fills?: Record<string, Track>; strokes?: Record<string, Track>;
};
export interface Paint {
  type: "SOLID" | "GRADIENT_LINEAR";
  color?: Color; opacity?: number;
  stops?: number[][]; gt?: number[][];
}
export interface TextSegment {
  s: number; e: number; font: string; style: string; size: number; weight: number;
  lh: "AUTO" | [string, number]; ls?: [string, number]; fills?: Paint[]; tc?: string; td?: string;
}
export interface SceneNode {
  id: string; name: string; type: string; parent: string; m: Matrix; w: number; h: number;
  opacity?: number; clip?: boolean; fills?: Paint[]; strokes?: Paint[];
  sw?: number | number[]; sa?: "INSIDE" | "OUTSIDE" | "CENTER";
  dash?: number[]; cap?: string; join?: string; radius?: number | number[];
  effects?: { type: string; c: Color; x: number; y: number; r: number; s: number }[];
  paths?: [string, string][];
  text?: string; segs?: TextSegment[]; ah?: string; av?: string; ar?: string; trunc?: string;
  tracks?: Tracks;
}
export interface HeroScene { id: string; w: number; h: number; clip?: boolean; fills?: Paint[]; nodes: SceneNode[] }
