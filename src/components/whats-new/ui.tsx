import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import assistantIcon from "@/assets/ai-assistant-icon.svg";
import workspaceIcon from "@/assets/workspace-icon.svg";
import editorIcon from "@/assets/Foxit-PDF-Editor-icon.svg";
import { Bolt, Check, Sigma, Ruler } from "lucide-react";

type BtnProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "onDark" | "onOrange" | "onOrangeGhost";
  className?: string;
  onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-[10px] px-7 text-base font-semibold whitespace-nowrap transition-colors duration-200";

const variants: Record<NonNullable<BtnProps["variant"]>, string> = {
  primary: "h-12 bg-fx-orange text-white hover:bg-fx-orange-dark",
  secondary:
    "h-11 border border-fx-line bg-white text-fx-ink hover:border-fx-orange hover:text-fx-orange",
  outline:
    "h-11 border-[1.5px] border-fx-orange bg-white px-6 text-fx-orange hover:bg-fx-orange hover:text-white",
  onDark:
    "h-12 border border-white/60 bg-transparent text-white hover:border-white hover:bg-white/10",
  onOrange: "h-14 bg-white text-fx-orange hover:bg-fx-cream",
  onOrangeGhost: "h-14 border-[1.5px] border-white/70 text-white hover:bg-white/10",
};

export function Btn({ href, children, variant = "primary", className, onClick }: BtnProps) {
  return (
    <a href={href} onClick={onClick} className={cn(base, variants[variant], className)}>
      {children}
    </a>
  );
}

export function Eyebrow({
  children,
  tone = "orange",
  className,
}: {
  children: ReactNode;
  tone?: "orange" | "light";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "text-base font-semibold tracking-[0.12em] uppercase",
        tone === "orange" ? "text-fx-orange" : "text-white/75",
        className,
      )}
    >
      {children}
    </p>
  );
}

export function SectionTitle({
  children,
  className,
  dark = false,
}: {
  children: ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <h2
      className={cn(
        "text-[clamp(1.9rem,3.4vw,2.375rem)] leading-[1.3] font-extrabold tracking-[0.02em] text-balance",
        dark ? "text-white" : "text-fx-ink",
        className,
      )}
    >
      {children}
    </h2>
  );
}

export function CheckPoint({
  lead,
  rest,
  dark = false,
}: {
  lead: string;
  rest: string;
  dark?: boolean;
}) {
  return (
    <div className="grid grid-cols-[24px_1fr] items-start gap-3.5">
      {dark ? (
        <span className="mt-0.5 grid size-6 place-items-center rounded-full bg-fx-orange">
          <Check className="size-4 text-white" strokeWidth={3} />
        </span>
      ) : (
        <span className="mt-0.5 grid size-6 place-items-center rounded-full border-2 border-fx-orange">
          <Check className="size-3.5 text-fx-orange" strokeWidth={3} />
        </span>
      )}
      <p className={cn("text-base leading-[1.55]", dark ? "text-white/90" : "text-fx-body")}>
        <strong className={cn("font-semibold", dark ? "text-white" : "text-fx-ink")}>{lead}</strong>{" "}
        {rest}
      </p>
    </div>
  );
}

/**
 * Product app icons. Assistant and Workspace use the uploaded SVG marks;
 * AEC and MathML use tinted containers, matching the source page.
 */
export function AppIcon({
  product,
  size = 50,
  className,
}: {
  product: "workspace" | "assistant" | "editor" | "aec" | "mathml";
  size?: number;
  className?: string;
}) {
  if (product === "assistant") {
    return (
      <img
        src={assistantIcon}
        alt=""
        aria-hidden="true"
        width={size}
        height={size}
        className={cn("block", className)}
        style={{ width: size, height: size }}
      />
    );
  }
  if (product === "workspace") {
    return (
      <img
        src={workspaceIcon}
        alt=""
        aria-hidden="true"
        width={size}
        height={size}
        className={cn("block", className)}
        style={{ width: size, height: size }}
      />
    );
  }
  if (product === "editor") {
    return (
      <img
        src={editorIcon}
        alt=""
        aria-hidden="true"
        width={size}
        height={size}
        className={cn("block", className)}
        style={{ width: size, height: size }}
      />
    );
  }
  const Icon = product === "aec" ? Ruler : Sigma;
  return (
    <span
      className={cn("grid place-items-center rounded-[0.7rem] bg-fx-cream", className)}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <Icon className="text-fx-orange" style={{ width: size * 0.5, height: size * 0.5 }} />
    </span>
  );
}

export function BoltIcon({ className }: { className?: string }) {
  return <Bolt className={className} />;
}
