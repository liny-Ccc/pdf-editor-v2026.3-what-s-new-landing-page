import { useId } from "react";
import { motion, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { sampleRing } from "./ring-motion";

// Geometry of the Figma rings 2:1125 (exported SVGs: box size, circle radius).
// The drop shadow and foreground blur are drawn here so the pulse can grow them
// the way Figma does; the filter region is widened so the peak glow is not clipped.
const ringGeometry = [
  { size: 241.718, radius: 108.109 },
  { size: 404.974, radius: 183.737 },
  { size: 568.231, radius: 259.365 },
  { size: 731.487, radius: 334.993 },
  { size: 894.744, radius: 410.622 },
  { size: 1058, radius: 486.25 },
] as const;

function Ring({ size, radius, index, beats }: { size: number; radius: number; index: number; beats: MotionValue<number> }) {
  const filterId = `idp-v2-ring-filter-${useId().replace(/[^A-Za-z0-9_-]/g, "")}`;
  const state = useTransform(beats, (time) => sampleRing(index, time));
  const opacity = useTransform(state, (ring) => ring.opacity);
  const transform = useTransform(state, (ring) => `translate(-50%, -50%) scale(${ring.scale})`);
  const glow = useTransform(state, (ring) => ring.glow);
  const blur = useTransform(state, (ring) => ring.blur);
  const { glowAlpha } = state.get();
  const center = size / 2;
  return (
    <motion.svg className={`idp-v2-ring idp-v2-ring-${index + 1}`} width={size} height={size}
      viewBox={`0 0 ${size} ${size}`} fill="none" overflow="visible" style={{ opacity, transform }}>
      <defs>
        <filter id={filterId} x="-25%" y="-25%" width="150%" height="150%" colorInterpolationFilters="sRGB">
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
          <motion.feGaussianBlur stdDeviation={glow} />
          <feColorMatrix type="matrix" values={`0 0 0 0 0.219608 0 0 0 0 0.533333 0 0 0 0 1 0 0 0 ${glowAlpha} 0`} result="glow" />
          <feBlend mode="normal" in="SourceGraphic" in2="glow" />
          <motion.feGaussianBlur stdDeviation={blur} />
        </filter>
      </defs>
      <g filter={`url(#${filterId})`}>
        <circle cx={center} cy={center} r={radius} stroke="#3888FF" strokeWidth="1.5" />
      </g>
    </motion.svg>
  );
}

export function HeroRings({ beats }: { beats: MotionValue<number> }) {
  return (
    <div className="idp-v2-hero-rings" aria-hidden="true">
      {ringGeometry.map(({ size, radius }, index) => (
        <Ring key={size} size={size} radius={radius} index={index} beats={beats} />
      ))}
    </div>
  );
}
