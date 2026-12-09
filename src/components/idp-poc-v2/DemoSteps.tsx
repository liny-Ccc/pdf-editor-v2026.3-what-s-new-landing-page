import { RequestCta } from "@/components/idp-poc/ui";
import { demoSteps } from "./content-v2";

export function DemoSteps() {
  return (
    <section id="how-it-works" className="idp-section idp-how idp-v2-demo">
      <div className="fx-shell">
        <div className="idp-section-heading">
          <h2>Benefits of a Personalized<br className="idp-v2-demo-break" /> Foxit IDP Demo</h2>
        </div>
        <ol className="idp-steps idp-v2-demo-steps">
          {demoSteps.map(([title, body], index) => (
            <li key={title}>
              <span className="idp-step-number">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
        <RequestCta />
      </div>
    </section>
  );
}
