import {
  Bot,
  Layers,
  ScanText,
  ShieldCheck,
  UserRoundCheck,
  Fingerprint,
  Play,
  Server,
  Network,
  Activity,
  SlidersHorizontal,
  Repeat2,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Heading, Eyebrow, RequestCta } from "@/components/idp-poc/ui";
import { HeroAnimation } from "./HeroAnimation";
import { VideoOverview, VideoOverviewProvider, useVideoOverview } from "@/components/idp-poc/VideoOverview";
import { faqs } from "@/components/idp-poc/content";
import { DemoForm } from "./DemoForm";
import { DemoSteps } from "./DemoSteps";
import { benefitsV2, benefitKindsV2, featuresV2 } from "./content-v2";
import foxitLogo from "@/components/idp-poc/foxit-logo.svg";
import { HeroRings } from "./HeroRings";
import { MotionToggle } from "./MotionToggle";
import { UseCases } from "./UseCases";
import { useHeroMotion } from "./use-hero-motion";
import { BenefitCards } from "./BenefitCards";

const featureIcons = [
  Layers,
  ScanText,
  ShieldCheck,
  UserRoundCheck,
  Bot,
  Fingerprint,
  Network,
  Activity,
  Server,
];
const miniFlowIcons = [SlidersHorizontal, Repeat2, Wrench];
export function IdpPocV2Page() {
  return (
    <VideoOverviewProvider>
      <IdpPocV2Content />
    </VideoOverviewProvider>
  );
}

function IdpPocV2Content() {
  const { openVideo } = useVideoOverview();
  const heroMotion = useHeroMotion();
  return (
    <div className="idp-page idp-v2">
      <header className="idp-header">
        <div className="fx-shell idp-header-inner">
          <a className="idp-brand" href="#idp-top" aria-label="Foxit IDP, back to top">
            <img src={foxitLogo} alt="" width={90} height={36} />
            <span>INTELLIGENT DOCUMENT PROCESSING</span>
          </a>
          <RequestCta compact />
        </div>
      </header>
      <main id="idp-top">
        <section className="idp-hero" ref={heroMotion.sectionRef}>
          <HeroRings beats={heroMotion.beats} />
          <div className="fx-shell idp-hero-grid">
            <div className="idp-hero-copy">
              <Eyebrow>Foxit Intelligent Document Processing</Eyebrow>
              <h1>
                {"The Intelligent Document "}<span>Control Plane</span>
              </h1>
              <h2 className="idp-hero-subhead">Get a custom demo of Foxit IDP today.</h2>
              <p className="idp-hero-body">
                Transform documents into enterprise-ready data with smarter workflows that combine AI
                orchestration and human-in-the-loop validation to deliver better accuracy, operational
                efficiency and faster decisioning.
              </p>
              <div className="idp-hero-actions">
                <RequestCta />
                <Button variant="ghost" className="idp-secondary" aria-haspopup="dialog"
                  onClick={(event) => openVideo(event.currentTarget)}>
                  <Play aria-hidden="true" />How It Works
                </Button>
              </div>
            </div>
            <HeroAnimation beats={heroMotion.beats} enabled={heroMotion.enabled} />
          </div>
          <MotionToggle tone="dark" paused={heroMotion.paused} onToggle={heroMotion.toggle}
            hidden={!heroMotion.enabled} />
        </section>
        <section className="idp-section idp-value">
          <div className="fx-shell">
            <div className="idp-section-heading">
              <h2>Improve Enterprise Document Operations</h2>
              <p className="idp-intro">Foxit IDP turns unstructured documents into validated data for your business-critical systems.</p>
            </div>
            <BenefitCards items={benefitsV2} order={benefitKindsV2} />
            <div className="idp-v2-value-cta"><RequestCta /></div>
          </div>
        </section>
        <VideoOverview />
        <DemoSteps />
        <section className="idp-section idp-features">
          <div className="fx-shell">
            <Heading
              eyebrow="The processing platform"
              title="Control Your Document Processing Workflows"
            >
              Create custom workflows, apply validation rules, and set routing from a single platform.
              Track processing activity, exceptions, and review decisions so you can find and resolve
              issues as document volumes grow.
            </Heading>
            <div className="idp-features-grid idp-v2-features-grid">
              {featuresV2.map(([title, body], i) => {
                const Icon = featureIcons[i] ?? Layers;
                return (
                  <article key={title} className={i === 0 ? "idp-feature-lead" : ""}>
                    <div className="idp-feature-icon">
                      <Icon size={27} strokeWidth={1.5} />
                    </div>
                    <h3>{title}</h3>
                    <p>{body}</p>
                    {i === 0 && (
                      <div className="idp-mini-flow">
                        {["Configure", "Reuse", "Refine"].map((label, j) => {
                          const MiniIcon = miniFlowIcons[j] ?? Layers;
                          return (
                            <div key={label}>
                              <MiniIcon size={19} strokeWidth={1.6} />
                              <span>{label}</span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>
        <section className="idp-final idp-v2-banner">
          <div className="fx-shell idp-final-inner">
            <div>
              <h2>Unclog Your Document Pipeline</h2>
              <p>
                Book a live demo to see how Foxit IDP handles growing document volume and catches
                extraction errors before data reaches your business systems.
              </p>
            </div>
            <RequestCta />
          </div>
        </section>
        <UseCases />
        <DemoForm />
        <section className="idp-section idp-faq">
          <div className="fx-shell idp-faq-grid">
            <Heading
              eyebrow="Before you begin"
              title="Questions About a Foxit IDP Proof of Concept"
            />
            <Accordion type="multiple" className="idp-accordion">
              {faqs.map(([q, a = ""], i) => (
                <AccordionItem key={q} value={`faq-${i}`}>
                  <AccordionTrigger>{q}</AccordionTrigger>
                  <AccordionContent>
                    {(() => {
                      const cut = a.indexOf(". ") + 1;
                      return cut > 0 ? (
                        <>
                          <strong>{a.slice(0, cut)}</strong>
                          {a.slice(cut)}
                        </>
                      ) : (
                        a
                      );
                    })()}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </main>
      <footer className="idp-footer">
        <div className="fx-shell">
          <span className="idp-footer-brand"><img src={foxitLogo} alt="Foxit" width={60} height={24} /></span>
          <span>Foxit IDP · Intelligent Document Processing</span>
        </div>
      </footer>
    </div>
  );
}
