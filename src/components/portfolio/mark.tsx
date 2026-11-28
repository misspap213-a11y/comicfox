export function Mark({ className }: { className?: string }) {
  return (
    <span className={`grid place-items-center overflow-hidden rounded-full bg-amber ${className ?? ""}`}>
      <img src="/fox-logo.png" alt="" aria-hidden="true" className="h-[78%] w-[78%] object-contain" />
    </span>
  );
}

export function Stamp() {
  return (
    <a
      href="#contact"
      className="tap relative grid size-20 place-items-center sm:size-24"
      aria-label="Hire Comicfox"
    >
      <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 size-full" aria-hidden="true">
        <circle
          cx="50"
          cy="50"
          r="46"
          fill="none"
          className="stroke-ink"
          strokeWidth="1.5"
          strokeDasharray="1.5 5"
        />
        <circle cx="50" cy="50" r="38" fill="none" className="stroke-ink" strokeWidth="1.25" />
      </svg>
      <span className="relative z-10 grid size-12 place-items-center rounded-full bg-paper">
        <span className="stamp-word">
          HIRE
          <br />
          ME
        </span>
      </span>
    </a>
  );
}

export function SectionLabel({
  children,
  tone = "ink",
}: {
  children: string;
  tone?: "ink" | "light";
}) {
  const text = tone === "light" ? "text-screen-fg" : "text-ink";
  const dot = tone === "light" ? "bg-screen-fg" : "bg-ink";
  return (
    <p className={`flex items-center gap-2 text-sm font-medium ${text}`}>
      <span className="flex" aria-hidden="true">
        <span className={`size-2 rounded-full ${dot}`} />
        <span className="-ml-0.5 size-2 rounded-full bg-amber" />
      </span>
      {children}
    </p>
  );
}
