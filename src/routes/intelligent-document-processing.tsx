import { createFileRoute } from "@tanstack/react-router";
import { IdpPocV2Page } from "@/components/idp-poc-v2/Page";
import idpCss from "@/components/idp-poc/idp-poc.css?url";
import videoCss from "@/components/idp-poc/video-overview.css?url";
import typographyCss from "@/components/idp-poc/typography.css?url";
import { faqSchema } from "@/components/idp-poc/content";
import v2Css from "@/components/idp-poc-v2/idp-poc-v2.css?url";
const canonicalUrl = "https://www.foxit.com/intelligent-document-processing/";
const title = "Foxit IDP Proof of Concept | Validate Your Workflow";
const description =
  "Request a custom Foxit IDP Proof of Concept. Evaluate document classification, extraction, validation, and human review using your business documents.";
export const Route = createFileRoute("/intelligent-document-processing")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonicalUrl },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl }, { rel: "stylesheet", href: idpCss }, { rel: "stylesheet", href: videoCss }, { rel: "stylesheet", href: typographyCss }, { rel: "stylesheet", href: v2Css }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(faqSchema) }],
  }),
  component: IdpPocV2Page,
});
