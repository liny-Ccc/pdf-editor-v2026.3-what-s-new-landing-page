import { useEffect, useId, useRef } from "react";
import { BEAT_MS } from "./motion-clock";

type BenefitKind = "blueprint" | "workers" | "rule";
const kinds: readonly BenefitKind[] = ["blueprint", "workers", "rule"];
const descriptions = {
  blueprint: "An invoice Workflow Blueprint, version 3, is reused with all five workflow steps complete.",
  workers: "Three Digital Workers finish the three illustrated documents. Processed: 3.",
  rule: "A rule flags the invoice total of $2,480 as different from the purchase order. Output is held for review.",
};

// All markup starts at rest. Finite Web Animations temporarily override it,
// leaving the same complete composition for SSR, no JS and reduced motion.
function useBenefitReplay(kind: BenefitKind) {
  const cardRef = useRef<HTMLElement>(null);
  const replayRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animations: Animation[] = [];
    const settle = () => {
      animations.forEach((animation) => animation.cancel());
      animations = [];
    };
    const animate = (selector: string, keyframes: Keyframe[], duration: number, delay = 0, fill: FillMode = "backwards") => {
      card.querySelectorAll<HTMLElement>(selector).forEach((element) => {
        animations.push(element.animate(keyframes, { duration, delay, easing: "ease-out", fill }));
      });
    };
    const pop = (selector: string, delay: number) => animate(selector, [
      { opacity: 0, transform: "scale(0.9)" }, { opacity: 1, transform: "scale(1)" },
    ], 180, delay);
    const replay = () => {
      settle();
      if (media.matches || !card.animate) return;
      if (kind === "blueprint") {
        animate(".benefit-blueprint-copy", [{ transform: "translate(-8px, 8px)", opacity: 0 }, { transform: "translate(0, 0)", opacity: 1 }], 240);
        for (let i = 0; i < 5; i++) {
          animate(`[data-rail-step="${i}"]`, [{ backgroundColor: "#dce8f8", color: "transparent" }, { backgroundColor: "#ff5f00", color: "#fff" }], 120, 240 + i * 60);
        }
        pop(".benefit-reused", 600);
      } else if (kind === "workers") {
        for (let i = 0; i < 3; i++) {
          animate(`[data-worker="${i}"] .benefit-worker-bar`, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], BEAT_MS, i * 160);
          pop(`[data-worker="${i}"] .benefit-worker-check`, BEAT_MS + i * 160);
        }
        // Overlay digits avoid timers and changing screen-reader announcements.
        // Each increment counts a completed illustrated row, never throughput.
        animate('[data-count="0"]', [{ opacity: 1 }, { opacity: 1 }], 400);
        animate('[data-count="1"]', [{ opacity: 1 }, { opacity: 1 }], 160, 400, "none");
        animate('[data-count="2"]', [{ opacity: 1 }, { opacity: 1 }], 160, 560, "none");
        animate('[data-count="3"]', [{ opacity: 0 }, { opacity: 0 }], 720);
      } else {
        animate(".benefit-rule-running", [{ opacity: 1 }, { opacity: 1 }], BEAT_MS);
        animate(".benefit-rule-running i", [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }], BEAT_MS);
        animate(".benefit-rule-flagged", [{ opacity: 1 }, { opacity: 1 }], 240, BEAT_MS, "none");
        animate(".benefit-rule-label", [{ opacity: 0 }, { opacity: 0 }], 640);
        animate(".benefit-rule-outline", [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], 240, BEAT_MS);
        pop(".benefit-mismatch", 640);
        animate(".benefit-output-line", [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], BEAT_MS, 620);
        animate(".benefit-held", [{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 1, transform: "translateY(0)" }], 180, 1020);
      }
    };
    replayRef.current = replay;
    const observer = window.IntersectionObserver ? new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting && entry.intersectionRatio >= 0.4) {
        replay();
        observer?.disconnect();
      }
    }, { threshold: 0.4 }) : null;
    observer?.observe(card);
    media.addEventListener("change", settle);
    return () => {
      observer?.disconnect();
      media.removeEventListener("change", settle);
      replayRef.current = null;
      settle();
    };
  }, [kind]);

  return { cardRef, replay: () => replayRef.current?.() };
}

function BlueprintFragment() {
  return <div className="benefit-blueprint-stack">
    <div className="benefit-blueprint-copy" />
    <div className="benefit-ui-window benefit-blueprint">
      <div className="benefit-blueprint-title"><span className="benefit-document-icon">$</span><div><strong>Invoice processing</strong><small>Workflow Blueprint</small></div></div>
      <div className="benefit-blueprint-rail">{[0, 1, 2, 3, 4].map((i) => <span key={i} data-rail-step={i}>✓</span>)}</div>
      <div className="benefit-blueprint-chips"><span className="benefit-chip benefit-version">Blueprint v3</span><span className="benefit-chip benefit-reused">✓ Reused</span></div>
    </div>
  </div>;
}

function WorkerIcon() {
  return <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true"><path d="M8 2v2M6 2h4M3 7H1m14 0h-2M5 12v2m6-2v2" /><rect x="3" y="4" width="10" height="8" rx="2" /><path d="M6 7v2m4-2v2M6 10h4" /></svg>;
}

function WorkersFragment() {
  return <div className="benefit-ui-window benefit-workers">
    <div className="benefit-workers-header"><strong><span className="benefit-worker-icon"><WorkerIcon /></span> Digital Workers</strong><span className="benefit-processed">Processed <span className="benefit-count">{[0, 1, 2, 3].map((i) => <span key={i} data-count={i}>{i}</span>)}</span></span></div>
    <div className="benefit-worker-rows">{["INV-20418.pdf", "PO-1042.pdf", "Receipt-118.pdf"].map((file, i) => <div className="benefit-worker-row" data-worker={i} key={file}>
      <span className="benefit-worker-icon"><WorkerIcon /></span><span className="benefit-worker-file">{file}</span><span className="benefit-worker-track"><span className="benefit-worker-bar" /></span><span className="benefit-worker-check">✓</span>
    </div>)}</div>
  </div>;
}

function RuleFragment() {
  return <div className="benefit-ui-window benefit-rule">
    <div className="benefit-rule-badge"><span className="benefit-rule-label">⚠ Rule · Total matches PO</span><span className="benefit-rule-running"><i>◌</i> Running</span><span className="benefit-rule-flagged">⚠ Flagged</span></div>
    <div className="benefit-rule-total"><small>Total</small><div><strong className="benefit-rule-value">$2,480<span className="benefit-rule-outline" /></strong><span className="benefit-chip benefit-mismatch">⚠ Differs from PO</span></div></div>
    <div className="benefit-rule-footer"><span className="benefit-chip benefit-held">⊙ Held for review</span><span className="benefit-output-line" /><span className="benefit-output"><span className="benefit-lock" /> Output</span></div>
  </div>;
}

function BenefitCard({ title, body, kind }: { title: string; body: string; kind: BenefitKind }) {
  const id = useId();
  const { cardRef, replay } = useBenefitReplay(kind);
  return <article ref={cardRef} className="idp-v2-benefit-card" tabIndex={0} aria-labelledby={`${id}-title`} onMouseEnter={replay} onFocus={replay}>
    <div className="benefit-plate" role="img" aria-label={descriptions[kind]}>
      <div className="benefit-fragment" aria-hidden="true">
        {kind === "blueprint" ? <BlueprintFragment /> : kind === "workers" ? <WorkersFragment /> : <RuleFragment />}
      </div>
    </div>
    <h3 id={`${id}-title`}>{title}</h3>
    <p>{body}</p>
  </article>;
}

export function BenefitCards({ items, order = kinds }: { items: readonly (readonly [string, string])[]; order?: readonly BenefitKind[] }) {
  return <div className="idp-benefits idp-v2-benefits">{items.map(([title, body], i) =>
    <BenefitCard key={title} title={title} body={body} kind={order[i] ?? "blueprint"} />,
  )}</div>;
}
