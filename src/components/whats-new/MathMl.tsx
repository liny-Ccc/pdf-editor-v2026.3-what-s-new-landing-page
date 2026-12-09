import { Btn, CheckPoint, Eyebrow, SectionTitle } from "./ui";
import { links, mathmlPoints } from "./data";
import { Reveal } from "./Reveal";
import { mathShot } from "./assets";

export function MathMl() {
  return (
    <section id="mathml" className="bg-fx-surface py-20 lg:py-24">
      <div className="fx-shell grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <Eyebrow className="mb-4">Document Policy Controls</Eyebrow>
          <SectionTitle className="mb-5">Put Document Policies Into Practice</SectionTitle>
          <p className="mb-8 max-w-[52ch] text-lg leading-[1.6] text-fx-body">
            Apply your organization&apos;s information protection and admin controls inside the PDF
            workflows your employees use every day. PDFs pick up sensitivity labels automatically,
            and IT decides how updates, apps, and AI features reach each user.
          </p>
          <div className="mb-9 flex flex-col gap-4">
            {mathmlPoints.map((p) => (
              <CheckPoint key={p.lead} {...p} />
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Btn href={links.protectSign}>Learn more</Btn>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <img
            src={mathShot}
            alt="Protect tab in Foxit PDF Editor with the Sensitivity tool and a Confidential label on a document"
            className="w-full rounded-2xl border border-fx-line shadow-fx-shot"
            loading="lazy"
          />
        </Reveal>
      </div>
    </section>
  );
}
