import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/whats-new/Hero";
import { Summary } from "@/components/whats-new/Summary";
import { Workspace } from "@/components/whats-new/Workspace";
import { Assistant } from "@/components/whats-new/Assistant";
import { Aec } from "@/components/whats-new/Aec";
import { MathMl } from "@/components/whats-new/MathMl";
import { Cta } from "@/components/whats-new/Cta";

const title = "What's New in Foxit PDF Editor 2026.3 | Foxit";
const description =
  "Explore what's new in Foxit PDF Editor 2026.3, including AI form filling, AI Search, voice input, accessibility reporting, Purview labeling, and more.";
const path = "/pdf-editor/whats-new";
const baseUrl = "https://www.foxit.com";
const canonicalUrl = `${baseUrl}${path}/`;
// 1200x630 share card; ship public/images/pdf-editor-whats-new-2026-3-share.jpg with the page.
const shareImage = `${baseUrl}/images/pdf-editor-whats-new-2026-3-share.jpg`;
const shareAlt = "What's New in Foxit PDF Editor v2026.3 with AI Assistant, Workspace, and Accessibility Report previews";

export const Route = createFileRoute("/pdf-editor/whats-new")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: canonicalUrl },
      { property: "og:site_name", content: "Foxit" },
      { property: "og:locale", content: "en_US" },
      { property: "og:image", content: shareImage },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: shareAlt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: shareImage },
      { name: "twitter:image:alt", content: shareAlt },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: canonicalUrl }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "SoftwareApplication",
              name: "Foxit PDF Editor",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Windows, macOS",
              softwareVersion: "2026.3",
              releaseNotes: description,
              publisher: { "@type": "Organization", name: "Foxit" },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "PDF Editor", item: `${baseUrl}/pdf-editor/` },
                { "@type": "ListItem", position: 2, name: "What's New", item: canonicalUrl },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: WhatsNewPage,
});

function WhatsNewPage() {
  return (
    <main className="bg-white">
      <Hero />
      <Summary />
      <Workspace />
      <Assistant />
      <Aec />
      <MathMl />
      <Cta />
    </main>
  );
}
