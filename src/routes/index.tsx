import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Foxit Page Review Index" },
      { name: "description", content: "Internal review index for Foxit campaign pages." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ReviewIndex,
});

const pages = [
  {
    to: "/pdf-editor/whats-new" as const,
    title: "Foxit PDF Editor v2026.3 — What's New",
    description: "Release update page for Foxit PDF Editor v2026.3.",
  },
];

function ReviewIndex() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 py-16">
      <div className="w-full max-w-xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Internal review
        </p>
        <h1 className="mt-2 text-3xl font-bold text-foreground">Pages in this preview</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Select a page to review.
        </p>
        <ul className="mt-8 space-y-3">
          {pages.map((page) => (
            <li key={page.to}>
              <Link
                to={page.to}
                className="block rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary hover:bg-accent"
              >
                <span className="text-base font-semibold text-foreground">{page.title}</span>
                <span className="mt-1 block text-sm text-muted-foreground">
                  {page.description}
                </span>
                <span className="mt-2 block text-xs font-medium text-primary">{page.to}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
