import { useEffect, useState } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { chips, email, reels, xUrl } from "./data";
import { Stamp } from "./mark";

function XGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5" aria-hidden="true">
      <path
        fill="currentColor"
        d="M14.7 10.3 22.4 1.5h-1.8l-6.7 7.6L8.3 1.5H1.7l8.1 11.5L1.7 22.5h1.8l7.1-8.1 5.7 8.1h6.6l-8.2-12.2Zm-2.5 2.8-.8-1.2-6.6-9.2h2.8l5.3 7.4.8 1.2 6.9 9.6h-2.8l-5.6-7.8Z"
      />
    </svg>
  );
}

export function Hero() {
  const [reel, setReel] = useState(0);
  const [motionOk, setMotionOk] = useState(true);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setMotionOk(!reduce);
    if (reduce) return;
    const id = window.setInterval(() => {
      setReel((n) => (n + 1) % reels.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, []);

  const frame = reels[reel] ?? reels[0];

  return (
    <section id="top" className="scroll-mt-28 px-4 pb-8 pt-6 sm:px-8 lg:px-10">
      <div className="relative mx-auto max-w-3xl text-center">
        <div className="mb-4 flex justify-center lg:absolute lg:right-0 lg:top-0 lg:mb-0">
          <Stamp />
        </div>
        <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1.5 text-xs font-medium text-ink shadow-card">
          <span className="grid size-5 place-items-center rounded-full bg-ink text-amber">
            <span className="size-1.5 rounded-full bg-amber" />
          </span>
          B.Sc. Computer Science · Tansian University
        </p>
        <h1 className="mt-5 text-5xl font-extrabold tracking-tight text-ink sm:text-6xl lg:text-7xl">
          I’m <span className="text-amber">Comicfox</span>
          <span className="caret" aria-hidden="true" />
        </h1>
        <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-muted">
          Programmer. I build the web apps, mobile apps, desktop tools, and Python that have to be right.
        </p>
      </div>

      <div className="mx-auto mt-10 grid items-center gap-8 lg:grid-cols-12">
        <aside className="order-3 lg:order-1 lg:col-span-3">
          <p className="text-sm text-muted">Find me</p>
          <div className="mt-3 flex gap-2">
            <a
              href={xUrl}
              target="_blank"
              rel="noreferrer"
              className="tap grid size-11 place-items-center rounded-full border border-line bg-card text-ink"
              aria-label="Comicfox on X"
            >
              <XGlyph />
            </a>
            <a
              href={`mailto:${email}`}
              className="tap grid size-11 place-items-center rounded-full border border-line bg-card text-ink"
              aria-label="Email Comicfox"
            >
              <Mail className="size-4" />
            </a>
          </div>
          <div className="mt-8 flex items-baseline gap-3">
            <p className="font-mono text-3xl font-medium text-amber">07</p>
            <p className="text-sm leading-snug text-ink">
              systems in this file
              <span className="mt-1 block text-muted">from escrow to limit orders</span>
            </p>
          </div>
        </aside>

        <div className="order-1 lg:order-2 lg:col-span-6">
          <div className="relative">
            <div className="overflow-hidden rounded-3xl bg-screen text-screen-fg shadow-soft">
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                <span className="size-2.5 rounded-full bg-amber" />
                <span className="size-2.5 rounded-full bg-white/20" />
                <span className="size-2.5 rounded-full bg-white/20" />
                <p className="ml-2 truncate font-mono text-xs text-screen-dim">{frame.file}</p>
                <p className="ml-auto font-mono text-xs text-amber">{motionOk ? "live" : "still"}</p>
              </div>
              <div key={frame.file} className="reel-in min-h-52 px-5 py-5 font-mono text-sm leading-7 sm:min-h-56 sm:text-base">
                {frame.lines.map((line) => (
                  <p
                    key={line.text}
                    className={
                      line.tone === "amber"
                        ? "text-amber"
                        : line.tone === "dim"
                          ? "text-screen-dim"
                          : "text-screen-fg"
                    }
                  >
                    {line.text}
                  </p>
                ))}
                <p className="text-screen-dim">
                  <span className="text-amber">❯</span> waiting on the next file
                  <span className="caret" />
                </p>
              </div>
            </div>
            <div className="relative z-10 -mt-5 flex justify-center gap-3">
              <a
                href="#work"
                className="tap inline-flex min-h-12 items-center gap-2 rounded-full bg-amber px-5 text-sm font-semibold text-amber-ink"
              >
                Work
                <span className="grid size-6 place-items-center rounded-full bg-ink text-amber">
                  <ArrowUpRight className="size-3.5" />
                </span>
              </a>
              <a
                href="#contact"
                className="tap inline-flex min-h-12 items-center rounded-full border border-line bg-card px-5 text-sm font-semibold text-ink"
              >
                Hire me
              </a>
            </div>
          </div>
        </div>

        <aside className="order-2 lg:order-3 lg:col-span-3">
          <p className="font-mono text-xs uppercase tracking-widest text-amber">// note</p>
          <p className="mt-2 max-w-xs text-base leading-relaxed text-ink">
            If it moves money, remembers a person, or has to be fast, I want the hard version.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {chips.map((chip, i) => (
              <li
                key={chip}
                className={
                  i % 2 === 0
                    ? "float-a rounded-full bg-ink px-3 py-1.5 text-xs font-medium text-paper"
                    : "float-b rounded-full bg-amber px-3 py-1.5 text-xs font-semibold text-amber-ink"
                }
              >
                {chip}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
