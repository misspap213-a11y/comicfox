export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="16" className="fill-amber" />
      <path
        className="fill-amber-ink"
        d="M10.6 15.8 8.2 6.4 15.4 13.6 18.2 13.2 24.2 14.2 27.8 16.6 25.2 18.6 19.6 19.2 16.2 22.6 9.6 21.4 7.4 18.2Z"
      />
      <path className="fill-amber" d="m10.4 11.2 1.7-3.2 2.6 4.1z" />
      <circle cx="14.2" cy="16.8" r="1.15" className="fill-amber" />
    </svg>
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
