import { AppIcon, Eyebrow, SectionTitle } from "./ui";
import { summary } from "./data";
import { Reveal, RevealItem } from "./Reveal";

export function Summary() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="fx-shell">
        <Reveal className="mx-auto mb-14 max-w-[720px] text-center">
          <Eyebrow className="mb-4">What's in this release</Eyebrow>
          <SectionTitle>3 updates worth installing for</SectionTitle>
        </Reveal>
        <Reveal staggerChildren className="grid gap-6 md:grid-cols-3">
          {summary.map((card) => (
            <RevealItem
              key={card.title}
              className="flex h-full flex-col rounded-2xl border border-fx-cream-line bg-fx-card p-7 shadow-fx-card transition-shadow duration-300 hover:shadow-[0_0.6rem_2rem_0_var(--fx-cream-line)]"
            >
              <AppIcon product={card.icon} className="mb-5" />
              <p className="mb-2 text-sm font-bold tracking-[0.12em] text-fx-orange uppercase">
                {card.eyebrow}
              </p>
              <h3 className="mb-3 text-xl leading-[1.35] font-bold text-fx-ink">{card.title}</h3>
              <p className="text-[15px] leading-[1.6] text-fx-body">{card.body}</p>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
