import { useEffect, useRef, useState } from "react";
import { animate, useMotionValue, useMotionValueEvent } from "framer-motion";
import { Heading } from "@/components/idp-poc/ui";
import { MotionToggle } from "./MotionToggle";
import { ProcessPanel } from "./ProcessPanel";
import { ProcessSteps } from "./ProcessSteps";
import { sampleProcess, PROCESS_LOOP_BEATS, PROCESS_STEP_BEATS } from "./process-state";
import { useHeroMotion } from "./use-hero-motion";
import { BEAT_MS } from "./motion-clock";

export function ProcessSection() {
  // A separate instance of the shared clock leaves hero/ring playback independent.
  const motion = useHeroMotion({ startThreshold: 0.4 });
  const [beats, setBeats] = useState(0);
  useMotionValueEvent(motion.beats, "change", setBeats);
  const pausedAt = useRef(0);
  const resumeOffset = useRef(0);
  useEffect(() => {
    if (!motion.enabled) {
      pausedAt.current = 0;
      resumeOffset.current = 0;
    }
  }, [motion.enabled]);
  function toggle() {
    const clockBeat = motion.clockRef.current?.tick().beats ?? beats;
    if (motion.paused) resumeOffset.current = clockBeat - pausedAt.current;
    else pausedAt.current = clockBeat - resumeOffset.current;
    motion.toggle();
  }
  function jumpTo(index: number) {
    if (!motion.enabled) return;
    const clockBeat = motion.clockRef.current?.tick().beats ?? beats;
    const current = motion.paused ? pausedAt.current : Math.max(0, clockBeat - resumeOffset.current);
    const target = Math.floor(current / PROCESS_LOOP_BEATS) * PROCESS_LOOP_BEATS + index * PROCESS_STEP_BEATS;
    if (motion.paused) {
      pausedAt.current = target;
      resumeOffset.current = clockBeat - target;
      motion.toggle();
    } else {
      resumeOffset.current = clockBeat - target;
      setBeats(clockBeat + 0.0001);
    }
  }
  // The clock still eases to rest. Keep the user's selected step even when its
  // final fraction of a beat crosses a hand-off behind the overview.
  const sequenceBeat = motion.paused ? pausedAt.current : Math.max(0, beats - resumeOffset.current);
  const overview = !motion.enabled || motion.paused;
  const overviewMix = useMotionValue(1);
  const [mix, setMix] = useState(1);
  useMotionValueEvent(overviewMix, "change", setMix);
  useEffect(() => {
    const animation = animate(overviewMix, overview ? 1 : 0, {
      duration: motion.enabled ? BEAT_MS / 1000 : 0, ease: "easeInOut",
    });
    return () => animation.stop();
  }, [overview, motion.enabled, overviewMix]);
  const state = sampleProcess(sequenceBeat, overview);
  const playing = sampleProcess(sequenceBeat);
  state.connectors = playing.connectors.map(fill => fill + (1 - fill) * mix);

  return (
    <section id="how-it-works" className="idp-section idp-how" ref={motion.sectionRef}>
      <div className="fx-shell idp-v2-process-layout">
        <Heading
          eyebrow="FROM DEMO TO PROOF OF CONCEPT"
          title="Build and Validate a Workflow Around Your Requirements"
        >
          A Foxit specialist works with your team from scoping to evaluation. The process is
          designed to answer a practical question: can this workflow handle the documents and
          decisions your business depends on?
        </Heading>
        <ProcessPanel sequenceBeat={sequenceBeat} overview={overview} enabled={motion.enabled} />
        <ProcessSteps state={state} onSelect={motion.enabled ? jumpTo : undefined} />
      </div>
      <MotionToggle tone="light" subject="process" paused={motion.paused}
        onToggle={toggle} hidden={!motion.enabled} />
    </section>
  );
}
