import { useLayoutEffect, useRef, useState } from "react";
import { BEAT_MS } from "./motion-clock";
import { USE_CASE_ENTRANCE } from "./use-case-timeline";

/** Null is the complete SSR/no-JS composition; -1 is an armed entrance. */
export function useUseCaseEntrance() {
  const sectionRef = useRef<HTMLElement>(null);
  const columns = useRef<(HTMLElement | null)[]>([]);
  const [elapsed, setElapsed] = useState<(number | null)[]>([null, null, null]);
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const stacked = matchMedia("(max-width: 900px)");
    const starts: (number | null)[] = [null, null, null];
    const complete = [false, false, false];
    let lastStart = -Infinity;
    let frame = 0;
    let disposed = false;
    function tick(now: number) {
      frame = 0;
      if (disposed) return;
      let active = false;
      const next = USE_CASE_ENTRANCE.map((column, index) => {
        if (complete[index]) return column.rest;
        const start = starts[index];
        if (start == null) return -1;
        const elapsed = now - start + column.start;
        complete[index] = elapsed >= column.rest;
        active ||= !complete[index];
        return Math.min(column.rest, elapsed);
      });
      setElapsed(next);
      if (active) frame = requestAnimationFrame(tick);
    }
    function visible(element: HTMLElement) {
      const rect = element.getBoundingClientRect();
      const overlap = Math.min(rect.bottom, innerHeight) - Math.max(rect.top, 0);
      return overlap >= Math.min(rect.height, innerHeight) * 0.35;
    }
    function check() {
      if (preference.matches) {
        complete.fill(true);
        cancelAnimationFrame(frame); frame = 0;
        setElapsed(USE_CASE_ENTRANCE.map(column => column.rest));
        return;
      }
      const now = performance.now();
      USE_CASE_ENTRANCE.forEach((_, index) => {
        const target = stacked.matches ? columns.current[index] : section;
        if (complete[index] || starts[index] !== null || !target || !visible(target)) return;
        starts[index] = Math.max(now, lastStart + 2 * BEAT_MS);
        lastStart = starts[index];
      });
      if (!frame && starts.some((start, index) => start !== null && !complete[index])) frame = requestAnimationFrame(tick);
    }
    setElapsed([-1, -1, -1]);
    check();
    const observer = new ResizeObserver(check);
    observer.observe(section);
    columns.current.forEach(column => { if (column) observer.observe(column); });
    addEventListener("scroll", check, { passive: true });
    addEventListener("resize", check);
    preference.addEventListener("change", check);
    stacked.addEventListener("change", check);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      removeEventListener("scroll", check);
      removeEventListener("resize", check);
      preference.removeEventListener("change", check);
      stacked.removeEventListener("change", check);
    };
  }, []);
  return { sectionRef, columns, elapsed };
}
