import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

export function RequestCta({
  inverse = false,
  compact = false,
}: {
  inverse?: boolean;
  compact?: boolean;
}) {
  return (
    <Button
      asChild
      className={`idp-cta ${inverse ? "idp-cta-inverse" : ""} ${compact ? "idp-cta-compact" : ""}`}
    >
      <a
        href="#request-poc"
        onClick={() =>
          window.setTimeout(
            () => document.getElementById("request-poc")?.focus({ preventScroll: true }),
            50,
          )
        }
      >
        Request a Demo
      </a>
    </Button>
  );
}
export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="idp-eyebrow">{children}</p>;
}
export function Heading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="idp-section-heading">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {children && <p className="idp-intro">{children}</p>}
    </div>
  );
}
