import { useEffect, useRef, useState } from "react";
import { useMotionValue } from "framer-motion";
import { BEAT_MS, createMotionClock } from "./motion-clock";
import type { MotionClock } from "./motion-clock";

export function useHeroMotion({ startThreshold = 0 }: { startThreshold?: number } = {}) {
  const sectionRef = useRef<HTMLElement>(null);
  const clockRef = useRef<MotionClock | null>(null);
  const beats = useMotionValue(0);
  const [paused, setPaused] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const pausedRef = useRef(false);
  const reconcileRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = !window.IntersectionObserver;
    let started = inView;
    let frame: number | undefined;
    let settling: ReturnType<typeof setTimeout> | undefined;

    function cancelFrame() {
      if (frame !== undefined) cancelAnimationFrame(frame);
      if (settling !== undefined) clearTimeout(settling);
      frame = undefined;
      settling = undefined;
    }

    function render() {
      frame = undefined;
      const state = clockRef.current?.tick();
      if (!state) return;
      beats.set(state.beats);
      if (state.running) frame = requestAnimationFrame(render);
    }

    function reconcile() {
      cancelFrame();
      setEnabled(!media.matches);
      if (media.matches) {
        clockRef.current = null;
        beats.set(0);
        return;
      }
      const clock = clockRef.current ??= createMotionClock({ now: () => performance.now() });
      const state = clock.setPlaying(!pausedRef.current && inView && !document.hidden);
      beats.set(state.beats);
      if (!state.running) return;
      // Hidden tabs suspend rAF. The clock integrates the full easing ramp even
      // if this timeout is throttled until the next visibility event.
      if (document.hidden) {
        settling = setTimeout(() => {
          settling = undefined;
          beats.set(clock.tick().beats);
        }, BEAT_MS);
      } else {
        frame = requestAnimationFrame(render);
      }
    }

    let observer: IntersectionObserver | null = null;
    function observeSection() {
      const section = sectionRef.current;
      if (!section || !window.IntersectionObserver) return;
      observer?.disconnect();
      // A tall mobile section cannot expose 40% of its own area on a short
      // screen. Use 40% of the available viewport in that case.
      const height = section.getBoundingClientRect().height;
      const threshold = startThreshold * Math.min(1, window.innerHeight / Math.max(1, height));
      observer = new IntersectionObserver(([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting && entry.intersectionRatio >= threshold) started = true;
        inView = started && entry.isIntersecting;
        reconcile();
      }, { threshold: [0, threshold] });
      observer.observe(section);
    }
    const resizeObserver = window.ResizeObserver ? new ResizeObserver(observeSection) : null;
    if (sectionRef.current) resizeObserver?.observe(sectionRef.current);
    window.addEventListener("resize", observeSection);
    observeSection();
    reconcileRef.current = reconcile;
    media.addEventListener("change", reconcile);
    document.addEventListener("visibilitychange", reconcile);
    reconcile();
    return () => {
      cancelFrame();
      observer?.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener("resize", observeSection);
      media.removeEventListener("change", reconcile);
      document.removeEventListener("visibilitychange", reconcile);
      reconcileRef.current = null;
      clockRef.current = null;
    };
  }, [beats, startThreshold]);

  function toggle() {
    pausedRef.current = !pausedRef.current;
    setPaused(pausedRef.current);
    reconcileRef.current?.();
  }

  return { sectionRef, clockRef, beats, paused, enabled, toggle };
}
