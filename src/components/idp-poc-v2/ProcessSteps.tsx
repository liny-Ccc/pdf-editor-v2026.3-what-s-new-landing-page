import type { CSSProperties } from "react";
import { steps } from "@/components/idp-poc/content";
import stepFocusGlow from "./assets/step-focus-glow.svg";
import type { sampleProcess } from "./process-state";

export function ProcessSteps({ state, onSelect }: {
  state: ReturnType<typeof sampleProcess>;
  onSelect?: ((index: number) => void) | undefined;
}) {
  return (
    <ol className="idp-steps idp-v2-steps">
      {steps.map(([title, body], index) => {
        const focused = state.focused[index];
        return (
          <li key={title} className={focused ? "idp-v2-step-focused" : "idp-v2-step-dimmed"}
            onClick={onSelect ? () => onSelect(index) : undefined}
            style={onSelect ? { cursor: "pointer" } : undefined}>
            <div className="idp-v2-step-marker">
              <img className="idp-v2-step-glow" src={stepFocusGlow} alt=""
                width={85} height={85} aria-hidden="true" style={{ opacity: focused ? 1 : 0 }} />
              {onSelect ? (
                <button type="button" className="idp-step-number"
                  aria-label={`Show step ${index + 1}: ${title}`}
                  aria-current={focused && state.focused.filter(Boolean).length === 1 ? "step" : undefined}
                  style={{ border: 0, font: "inherit", cursor: "pointer" }}
                  onClick={event => { event.stopPropagation(); onSelect(index); }}>
                  0{index + 1}
                </button>
              ) : <span className="idp-step-number">0{index + 1}</span>}
            </div>
            {index < steps.length - 1 && (
              <span className="idp-v2-step-connector" aria-hidden="true">
                <span className="idp-v2-step-fill" style={{
                  "--idp-v2-fill": state.connectors[index],
                } as CSSProperties} />
              </span>
            )}
            <h3>{title}</h3>
            <p>{body}</p>
          </li>
        );
      })}
    </ol>
  );
}
