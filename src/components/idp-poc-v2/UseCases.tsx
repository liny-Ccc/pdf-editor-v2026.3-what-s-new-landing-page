import type { CSSProperties } from "react";
import { cubicBezier } from "framer-motion";
import { Heading } from "@/components/idp-poc/ui";
import { workloadsV2 as workloads } from "./content-v2";
import lineGlow from "./assets/line-glow.svg";
import { UseCaseScene } from "./UseCaseScene";
import { useUseCaseEntrance } from "./use-use-case-entrance";
import { BURST_TRAVEL_MS, BURST_SETTLE_MS, COLUMN_MS, sampleUseCase } from "./use-case-timeline";

const entranceEase = cubicBezier(0.22, 1, 0.36, 1);
const descriptions = [
  "An inbox classifies invoices, purchase orders and receipts, then sends an invoice to a business system.",
  "A scanned record becomes structured fields; a review threshold flags the Lease record as Low.",
  "JM verifies the highlighted amount before the locked Approve claim action unlocks.",
];

function Divider({ burstMs }: { burstMs: number | null }) {
  const travel = Math.min(1, (burstMs ?? 0) / BURST_TRAVEL_MS);
  const position = travel < 0.5 ? 2 * travel ** 2 : 1 - (-2 * travel + 2) ** 2 / 2;
  const settle = Math.max(0, Math.min(1, ((burstMs ?? 0) - BURST_TRAVEL_MS) / BURST_SETTLE_MS));
  const style = {
    "--uc-light": `${position * 100}%`,
    "--uc-burst": burstMs === null ? 0 : 1 - settle,
    "--uc-rest": settle,
    "--uc-trail": `${position * 100}%`,
  } as CSSProperties;
  // As in V2 25:3941: the rest line sits under the section tint, the burst above it.
  return <>
    <img className="idp-v2-usecase-line-rest" src={lineGlow} alt="" aria-hidden="true" style={style} />
    <div className="idp-v2-usecase-divider" style={style} aria-hidden="true">
      <span className="idp-v2-usecase-horizontal"><i /><i /><i /></span>
      <span className="idp-v2-usecase-trail" />
      <span className="idp-v2-usecase-bloom" />
      <span className="idp-v2-usecase-light" />
    </div>
  </>;
}

export function UseCases() {
  const motion = useUseCaseEntrance();
  return (
    <section className="idp-section idp-v2-usecases" ref={motion.sectionRef}>
      <div className="fx-shell idp-v2-usecase-heading">
        <Heading eyebrow="Your use case, in focus" title="Create Custom Workflows for Your Use Case">
          Foxit IDP makes it easy to design workflows to meet your business needs, including the
          common use cases below.
        </Heading>
      </div>
      <div className="idp-v2-usecase-columns">
        {workloads.map(([title, body], index) => {
          const state = sampleUseCase(index, motion.elapsed[index] ?? Infinity);
          const progress = state.columnMs / COLUMN_MS;
          const eased = entranceEase(progress);
          return <article key={title} className="idp-v2-usecase-column"
            ref={element => { motion.columns.current[index] = element; }}>
            {index > 0 && <Divider burstMs={state.burstMs} />}
            <div className="idp-v2-usecase-content" style={{
              opacity: eased, transform: `translateY(${24 * (1 - eased)}px)`,
            }}>
              <div className="idp-v2-usecase-art"><UseCaseScene scene={index} time={state.sceneMs} /></div>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
            <p className="idp-v2-usecase-description">{descriptions[index]}</p>
          </article>;
        })}
      </div>
      <p className="idp-v2-usecase-note">
        Relevant for enterprise operations, shared service centers, BPOs, and systems
        integrators.
      </p>
    </section>
  );
}
