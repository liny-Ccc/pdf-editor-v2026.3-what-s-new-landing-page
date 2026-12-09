import { Monitor, Laptop, Globe, Smartphone } from "lucide-react";
import { Btn, Eyebrow } from "./ui";
import { links, platforms, foxitProtocol } from "./data";
import { Reveal } from "./Reveal";
import { heroShot } from "./assets";
import { launchDesktopAppOrFallback } from "./desktop-launch";

const platformIcons = {
  Windows: Monitor,
  macOS: Laptop,
  Web: Globe,
  Mobile: Smartphone,
} as const;

export function Hero() {
  const handleDesktopClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    launchDesktopAppOrFallback(foxitProtocol, links.trialFallback);
  };

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(158deg,var(--fx-eclipse-deep)_0%,var(--fx-eclipse)_50%,var(--fx-plum)_100%)] text-white">
      <div className="pointer-events-none absolute -top-[260px] -right-[140px] size-[780px] rounded-full bg-[radial-gradient(circle,rgba(255,95,0,0.38)_0%,rgba(255,95,0,0)_66%)]" />
      <div className="pointer-events-none absolute -bottom-[320px] -left-[200px] size-[700px] rounded-full bg-[radial-gradient(circle,rgba(145,49,160,0.45)_0%,rgba(145,49,160,0)_70%)]" />
      <div className="fx-shell relative pt-16 pb-16 lg:pt-[76px] lg:pb-20">
        <Eyebrow className="mb-5">New Release</Eyebrow>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8">
          <Reveal>
            <h1 className="mb-6 text-[clamp(2.25rem,4.2vw,3rem)] leading-[1.15] font-extrabold tracking-[0.02em] lg:leading-[1.3]">
              What&apos;s New in <br className="hidden sm:block" />
              Foxit PDF Editor <span className="text-fx-orange">v2026.3</span>
            </h1>
            <p className="mb-9 max-w-[52ch] text-lg leading-[1.58] text-white/85 lg:text-xl">
              An AI Assistant that fills forms and takes voice instructions, shared projects in
              Workspace, one report for accessibility issues, and more.
            </p>
            <div className="mb-8 flex flex-wrap items-center gap-4">
              <Btn href={links.trialFallback} onClick={handleDesktopClick}>
                Open Editor Desktop
              </Btn>
              <Btn href={links.cloud} variant="onDark">
                Open Editor Cloud
              </Btn>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {platforms.map((name) => {
                const Icon = platformIcons[name];
                return (
                  <span
                    key={name}
                    className="inline-flex items-center gap-[7px] rounded-full border border-white/20 px-3.5 py-1.5 text-sm text-white/70"
                  >
                    <Icon className="size-4" />
                    {name}
                  </span>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="min-w-0">
            <img
              src={heroShot}
              alt="Foxit PDF Editor v2026.3 accessibility report, AI Assistant voice input, and Workspace"
              className="w-full max-w-[760px] drop-shadow-[0_40px_70px_rgba(0,0,0,0.45)] lg:max-w-none lg:w-[110%] lg:-mr-[10%]"
              width={1200}
              height={961}
              fetchPriority="high"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
