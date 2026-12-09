import playCircle from "./assets/play-circle.svg";

export function MotionToggle({ tone, paused = false, onToggle, hidden = false, subject = "hero" }: {
  tone: "dark" | "light";
  paused?: boolean;
  onToggle?: () => void;
  hidden?: boolean;
  subject?: "hero" | "process";
}) {
  if (hidden) return null;
  if (onToggle) return (
    <button type="button" className={`idp-v2-motion-toggle idp-v2-motion-toggle-${tone}`}
      aria-label={`${paused ? "Play" : "Pause"} ${subject} animation`} onClick={onToggle}>
      <svg viewBox="0 0 18 18" width={18} height={18} fill="none" aria-hidden="true">
        <circle cx="9" cy="9" r="7.5" stroke="currentColor" />
        <path className="idp-v2-toggle-play" d="M7 5.5 12 9 7 12.5Z" fill="currentColor"
          style={{ opacity: paused ? 1 : 0 }} />
        <path className="idp-v2-toggle-pause" d="M7 6v6m4-6v6" stroke="currentColor" strokeWidth="1.5"
          style={{ opacity: paused ? 0 : 1 }} />
      </svg>
      {paused ? "play" : "pause"}
    </button>
  );
  return (
    <span className={`idp-v2-motion-toggle idp-v2-motion-toggle-${tone}`} aria-hidden="true">
      <img src={playCircle} alt="" width={18} height={18} />
      pause
    </span>
  );
}
