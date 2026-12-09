import { Btn, CheckPoint, Eyebrow, SectionTitle } from "./ui";
import { aecPoints, links } from "./data";
import { Reveal } from "./Reveal";
import { aecShot } from "./assets";

export function Aec() {
  return (
    <section id="aec" className="bg-white py-20 lg:py-24">
      <div className="fx-shell grid items-center gap-14 lg:grid-cols-2">
        <Reveal className="lg:order-2">
          <Eyebrow className="mb-4">Accessibility &amp; Compliance</Eyebrow>
          <SectionTitle className="mb-5">See Accessibility Issues and Plan Fixes</SectionTitle>
          <p className="mb-8 max-w-[52ch] text-lg leading-[1.6] text-fx-body">
            Foxit PDF Editor v2026.3 makes it easy to find and fix accessibility issues.
          </p>
          <div className="mb-9 flex flex-col gap-4">
            {aecPoints.map((p) => (
              <CheckPoint key={p.lead} {...p} />
            ))}
          </div>
          <Btn href={links.accessibility}>Learn more</Btn>
        </Reveal>
        <Reveal delay={0.1} className="lg:order-1">
          <img
            src={aecShot}
            alt="Accessibility tab in Foxit PDF Editor with Autotag, Full Check, and Accessibility Report tools"
            className="w-full rounded-2xl border border-fx-line shadow-fx-shot"
            loading="lazy"
          />
        </Reveal>
      </div>
    </section>
  );
}
