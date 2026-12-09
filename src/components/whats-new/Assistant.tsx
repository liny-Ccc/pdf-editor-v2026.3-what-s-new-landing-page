import type { ComponentType, ReactNode } from "react";
import {
  FilePenLine,
  Search,
  MessageSquareText,
  Mic,
  Languages,
  ShieldCheck,
} from "lucide-react";
import { Btn, Eyebrow, SectionTitle } from "./ui";
import { links } from "./data";
import { Reveal, RevealItem } from "./Reveal";

type Card = {
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  title: string;
  body: string;
  href: string;
  cta?: string;
  tagline?: string;
  extra?: ReactNode;
};

const cards: Card[] = [
  {
    icon: FilePenLine,
    title: "Fill forms with AI",
    body: "AI Assistant reads what each form field asks for and fills it in. You finish forms faster with less repetitive data entry.",
    tagline: "Available on Windows and Mac",
    href: links.pdfAiAssistant,
    cta: "Explore Features",
  },
  {
    icon: Search,
    title: "Search by meaning",
    body: "Ask a question in plain language. AI Search finds the relevant information, even when the document uses different wording.",
    tagline: "Spend less time guessing search terms",
    href: links.pdfAiAssistant,
    cta: "Explore Features",
  },
  {
    icon: MessageSquareText,
    title: "Edit your PDF through chat",
    body: "Describe the change you want, and AI Assistant applies it to your PDF. Chat now supports more editing tasks than v2026.2.",
    href: links.pdfAiAssistant,
  },
  {
    icon: Mic,
    title: "Speak your instructions",
    body: "Give AI Assistant instructions out loud. Ask questions or request changes while you keep working in the document.",
    href: links.pdfAiAssistant,
    cta: "Explore Features",
  },
  {
    icon: Languages,
    title: "Translate on your device",
    body: "Local AI translates document content on your device and keeps it there. Use it for sensitive files and data policies that rule out cloud AI.",
    href: links.localAi,
    cta: "Explore Local AI",
  },
  {
    icon: ShieldCheck,
    title: "Decide where AI appears",
    body: "Administrators can show or hide the AI tab and turn AI Assistant and Workspace on or off separately, using the Foxit Customization Wizard or Group Policy.",
    tagline: "Built for organizations with an AI policy",
    href: links.protectSign,
    cta: "Learn More",
  },
];

export function Assistant() {
  return (
    <section id="ai-assistant" className="bg-fx-surface py-20 lg:py-24">
      <div className="fx-shell">
        <Reveal className="mb-14 max-w-[58ch]">
          <Eyebrow className="mb-4">Document Intelligence</Eyebrow>
          <SectionTitle className="mb-5">New in AI Assistant</SectionTitle>
          <p className="text-lg leading-[1.6] text-fx-body">
            AI Assistant now fills forms, searches by meaning, and handles more edits through chat.
            You can speak your instructions and translate documents on your device with Local AI.
          </p>
        </Reveal>

        <Reveal
          staggerChildren
          className="mb-12 grid gap-px overflow-hidden rounded-[20px] border border-fx-line bg-fx-line md:grid-cols-2 xl:grid-cols-3"
        >
          {cards.map((c) => (
            <RevealItem key={c.title} className="h-full">
              <div className="flex h-full flex-col gap-4 bg-white px-8 pt-9 pb-10">
                <c.icon className="size-10 text-fx-orange" strokeWidth={1.5} />
                <div className="flex flex-1 flex-col">
                  <h3 className="mb-2.5 text-xl leading-[1.2] font-bold text-fx-ink">{c.title}</h3>
                  <p className="mb-3 text-base leading-[1.55] text-pretty text-fx-body">{c.body}</p>
                  {c.tagline ? (
                    <p className="text-sm font-semibold tracking-[0.02em] text-fx-orange">
                      {c.tagline}
                    </p>
                  ) : null}
                  {c.extra}
                  <div className="mt-auto pt-5">
                    <Btn href={c.href} variant="outline">
                      {c.cta ?? "Learn More"}
                    </Btn>
                  </div>
                </div>
              </div>
            </RevealItem>
          ))}
        </Reveal>

        <Reveal>
          <Btn href={links.pdfAiAssistant} variant="primary" className="h-14 px-8 text-lg">
            Explore AI Assistant
          </Btn>
        </Reveal>
      </div>
    </section>
  );
}
