import { Btn, CheckPoint, SectionTitle } from "./ui";
import { links, workspacePoints } from "./data";
import { Reveal } from "./Reveal";
import workspaceIcon from "@/assets/workspace-icon.svg";
import { Minus, Square, X, Search, MonitorPlay, FileText, CheckCircle2, ArrowUp } from "lucide-react";

function DocLines({ widths, accent }: { widths: number[]; accent?: number }) {
  return (
    <div className="flex flex-col gap-[9px]">
      {widths.map((w, i) => (
        <div
          key={i}
          className="h-[7px] rounded-[3px]"
          style={{ width: `${w}%`, background: i === accent ? "#FFC2A0" : "#d9dbe1" }}
        />
      ))}
    </div>
  );
}

function DocCard({
  label,
  labelBg,
  className,
  style,
  children,
}: {
  label: string;
  labelBg: string;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`absolute h-[250px] overflow-hidden rounded-lg bg-[linear-gradient(170deg,#ffffff_0%,#eef0f3_100%)] px-[22px] py-[26px] ${className ?? ""}`}
      style={{ boxShadow: "0 26px 50px -26px rgba(0,0,0,0.55)", ...style }}
    >
      <div className="mb-3.5 flex items-center gap-2">
        <span
          className="rounded-[4px] px-[7px] py-[3px] text-[11px] font-extrabold tracking-[0.1em] text-white"
          style={{ background: labelBg }}
        >
          {label}
        </span>
        <span className="h-[9px] flex-1 rounded-[3px] bg-[#a9abb4]" />
      </div>
      {children}
    </div>
  );
}

function TaskRow({
  icon,
  title,
  status,
  statusColor,
  muted,
  tint,
  progress,
  border = true,
}: {
  icon: React.ReactNode;
  title: string;
  status: React.ReactNode;
  statusColor: string;
  muted?: boolean;
  tint?: boolean;
  progress?: number;
  border?: boolean;
}) {
  return (
    <div
      className={`grid grid-cols-[26px_1fr_auto] items-center gap-3.5 px-4 py-[13px] ${border ? "border-b border-[#F0F0F0]" : ""}`}
      style={tint ? { background: "#FFFBF9" } : undefined}
    >
      <span
        className="grid size-[26px] place-items-center rounded-md"
        style={{ background: muted ? "#F8F8F8" : "#FFF0E7" }}
      >
        {icon}
      </span>
      <span className="flex flex-col gap-[5px]">
        <span
          className="text-sm font-semibold"
          style={{ color: muted ? "#757575" : "#2B2B2B" }}
        >
          {title}
        </span>
        {progress !== undefined && (
          <span className="block h-1 overflow-hidden rounded-[2px] bg-[#E3E3E3]">
            <span
              className="block h-1 rounded-[2px] bg-fx-orange"
              style={{ width: `${progress}%` }}
            />
          </span>
        )}
      </span>
      <span
        className="inline-flex items-center gap-[5px] text-[11px] font-semibold"
        style={{ color: statusColor }}
      >
        {status}
      </span>
    </div>
  );
}

function WorkspaceMockup() {
  return (
    <div className="relative mx-auto h-[420px] w-full max-w-[620px] sm:h-[470px]">
      <DocCard label="PDF" labelBg="#FF5F00" className="top-0 left-[2%] w-[40%] -rotate-[4deg]">
        <DocLines widths={[96, 88, 92, 84, 94, 78, 90, 66]} accent={2} />
      </DocCard>

      <DocCard
        label="DOC"
        labelBg="#182954"
        className="top-[26px] left-1/2 w-[42%] -ml-[21%]"
        style={{ boxShadow: "0 30px 56px -26px rgba(0,0,0,0.6)" }}
      >
        <DocLines widths={[100, 94, 88, 96, 82, 92, 62]} />
      </DocCard>

      <DocCard label="PPT" labelBg="#9131A0" className="top-1 right-[2%] w-[40%] rotate-[4deg]">
        <div className="grid grid-cols-2 gap-[9px]">
          <div className="flex h-[74px] flex-col gap-[5px] rounded-[5px] border border-[#e2e3e9] bg-[#f4f5f8] p-2">
            <div className="h-[6px] w-[66%] rounded-[3px] bg-[#FFC2A0]" />
            <div className="h-[5px] w-[92%] rounded-[3px] bg-[#d9dbe1]" />
            <div className="h-[5px] w-[78%] rounded-[3px] bg-[#d9dbe1]" />
          </div>
          <div className="flex h-[74px] flex-col gap-[5px] rounded-[5px] border border-[#e2e3e9] bg-[#f4f5f8] p-2">
            <div className="h-[6px] w-[52%] rounded-[3px] bg-[#d9dbe1]" />
            <div className="flex-1 rounded-[3px] bg-[#e6e7ed]" />
          </div>
        </div>
      </DocCard>

      <div
        className="absolute right-0 bottom-0 left-0 overflow-hidden rounded-xl border border-[#E3E3E3] bg-white"
        style={{ boxShadow: "0 34px 70px -28px rgba(0,0,0,0.65)" }}
      >
        <div className="flex items-center gap-3 border-b border-[#E3E3E3] bg-[#F8F8F8] px-4 py-3">
          <img src={workspaceIcon} alt="" aria-hidden="true" className="size-[26px]" />
          <span className="text-sm font-semibold text-[#2B2B2B]">Q3 Vendor Review — Workspace</span>
          <span className="ml-auto flex items-center gap-2.5 text-[#B3B3B3]">
            <Minus className="size-[18px]" />
            <Square className="size-4" />
            <X className="size-[18px]" />
          </span>
        </div>
        <div className="flex items-center gap-5 border-b border-[#E3E3E3] px-4">
          <span className="border-b-2 border-fx-orange py-2.5 text-xs font-semibold tracking-[0.02em] text-fx-orange">
            Tasks
          </span>
          <span className="py-2.5 text-xs text-[#757575]">Sources</span>
          <span className="py-2.5 text-xs text-[#757575]">Skills</span>
          <span className="ml-auto inline-flex items-center rounded-[5px] bg-[#FFF0E7] px-2 py-[3px] text-[11px] font-semibold tracking-[0.12em] text-[#757575] uppercase">
            3 files
          </span>
        </div>
        <div className="flex flex-col">
          <TaskRow
            icon={<Search className="size-4 text-fx-orange" />}
            title="Analyze Documents"
            statusColor="#0F8B8D"
            status={
              <>
                <CheckCircle2 className="size-[15px]" />
                Done
              </>
            }
          />
          <TaskRow
            icon={<MonitorPlay className="size-4 text-fx-orange" />}
            title="Build Slides"
            statusColor="#FF5F00"
            status="Running"
            tint
            progress={62}
          />
          <TaskRow
            icon={<FileText className="size-4 text-[#757575]" />}
            title="Create Report"
            statusColor="#B3B3B3"
            status="Queued"
            muted
            border={false}
          />
        </div>
        <div className="flex items-center gap-2.5 border-t border-[#E3E3E3] bg-[#F8F8F8] px-4 py-3">
          <span className="flex-1 rounded-lg border border-[#E3E3E3] bg-white px-3 py-[9px] text-[13px] text-[#B3B3B3]">
            Ask Workspace to revise the deck…
          </span>
          <span className="grid size-[34px] flex-none place-items-center rounded-lg bg-fx-orange">
            <ArrowUp className="size-[18px] text-white" />
          </span>
        </div>
      </div>
    </div>
  );
}

export function Workspace() {
  return (
    <section id="workspace" className="bg-white px-5 pb-24 sm:px-11">
      <div className="relative overflow-hidden rounded-[32px] bg-[linear-gradient(125deg,#2A1147_0%,#3B1450_45%,#55175F_100%)] text-white">
        <div
          className="pointer-events-none absolute -top-[180px] left-[46%] size-[660px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255,95,0,0.32) 0%, rgba(255,95,0,0) 70%)",
          }}
        />
        <div className="relative mx-auto max-w-[1240px] px-6 py-20 sm:px-14 lg:py-[88px]">
          <div className="grid items-center gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-[72px]">
            <Reveal>
              <div className="mb-6 flex items-center gap-3.5">
                <img src={workspaceIcon} alt="" aria-hidden="true" className="size-11" />
                <span className="text-base font-semibold tracking-[0.12em] text-fx-orange uppercase">
                  Foxit Workspace
                </span>
              </div>
              <SectionTitle dark className="mb-[22px]">
                Turn Documents Into Deliverables
              </SectionTitle>
              <p className="mb-[30px] max-w-[48ch] text-xl leading-[1.6] text-white/80">
                The new document intelligence platform from Foxit. Agentic iterations, interactive
                Q&amp;A, and Skills automation, so what you get back is a report, deck, or diagram,
                not a draft you still have to build.
              </p>
              <div className="mb-9 flex flex-col gap-[15px]">
                {workspacePoints.map((p) => (
                  <CheckPoint key={p.lead} dark {...p} />
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-[18px]">
                <Btn href={links.trial}>Download Workspace</Btn>
                <Btn
                  href={links.workspace}
                  variant="outline"
                  className="h-12 bg-transparent hover:bg-fx-orange"
                >
                  Learn More
                </Btn>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <WorkspaceMockup />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
