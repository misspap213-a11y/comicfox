export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="16" className="fill-amber" />
      <polygon points="10.5,14 14.2,3.2 18.4,13.2" className="fill-amber-ink" />
      <path
        className="fill-amber-ink"
        d="M8.2 16.2c.2 4.6 3.4 8 7.6 8 2.6 0 5-1 7.2-2.6l4.2-3.4-2.2-2.6c-2.6-1.6-5.6-2-8.2-1.2-2.2-1.4-4.4-1.6-6.4-.4-1.4.8-2.2 1.6-2.2 2.2z"
      />
      <circle cx="14.2" cy="17.2" r="1.35" className="fill-amber" />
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
