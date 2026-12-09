import { Check } from "lucide-react";
import { Btn, Eyebrow } from "./ui";
import { ctaList, foxitProtocol, links } from "./data";
import { Reveal } from "./Reveal";
import { launchDesktopAppOrFallback } from "./desktop-launch";

export function Cta() {
  const handleDesktopClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    launchDesktopAppOrFallback(foxitProtocol, links.trialFallback);
  };

  return (
    <section className="bg-[linear-gradient(120deg,var(--fx-orange)_0%,#a3335a_48%,var(--fx-plum)_100%)] py-20 text-white lg:py-24">
      <div className="fx-shell grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
        <Reveal>
          <Eyebrow className="mb-4 text-white">Start Today</Eyebrow>
          <h2 className="mb-5 text-[clamp(2rem,3.8vw,2.75rem)] leading-[1.25] font-extrabold tracking-[0.02em] text-balance">
            Do More with Documents.
          </h2>
          <p className="mb-9 max-w-[46ch] text-lg leading-[1.6] text-white/90">
            Try the AI that finishes the job. Foxit PDF Editor 2026.3, now available.
          </p>
          <div className="flex flex-wrap gap-4">
            <Btn href={links.trialFallback} variant="onOrange" onClick={handleDesktopClick}>
              Open Editor Desktop
            </Btn>
            <Btn href={links.cloud} variant="onOrangeGhost">
              Open Editor Cloud
            </Btn>
          </div>
          <p className="mt-7">
            <a
              href={links.releaseNotes}
              className="text-[15px] font-semibold text-white underline underline-offset-4 hover:opacity-80"
            >
              v2026.3 Release Notes NEEDS LINK
            </a>
          </p>
          <p className="mt-3 text-sm text-white/80">Included with your current subscription.</p>
        </Reveal>
        <Reveal delay={0.1} className="rounded-2xl bg-white/12 p-8 backdrop-blur-sm">
          <ul className="flex flex-col gap-4">
            {ctaList.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[15px] leading-[1.5]">
                <Check className="mt-0.5 size-5 flex-none" strokeWidth={3} />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
