import { useEffect, useState, type PointerEvent } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { About } from "./about";
import { Contact } from "./contact";
import { Console } from "./console";
import { email, marquee, nav } from "./data";
import { Hero } from "./hero";
import { Mark } from "./mark";
import { Stack } from "./stack";
import { Work } from "./work";

function ThemeButton() {
  function toggle() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("cf-theme", next ? "dark" : "light");
    } catch {
      /* ignore */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="tap grid size-11 place-items-center rounded-full text-inverse-fg"
      aria-label="Toggle color theme"
    >
      <Sun className="hidden size-4 dark:block" />
      <Moon className="size-4 dark:hidden" />
    </button>
  );
}

function Marquee() {
  const row = [...marquee, ...marquee];
  return (
    <div className="marquee overflow-hidden border-y-4 border-amber bg-screen text-screen-fg">
      <div className="marquee-track py-5">
        {row.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center">
            <span className="px-6 text-xl font-semibold tracking-tight sm:text-2xl">{item}</span>
            <span className="text-2xl text-amber" aria-hidden="true">
              +
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Site() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("top");

  useEffect(() => {
    const nodes = nav
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => Boolean(node));
    const obs = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit?.target.id) setActive(hit.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.2, 0.5] },
    );
    nodes.forEach((node) => obs.observe(node));
    return () => obs.disconnect();
  }, []);

  function onMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }

  return (
    <div className="min-h-screen bg-stage text-ink">
      <div
        onPointerMove={onMove}
        className="sheet relative mx-auto min-h-screen max-w-6xl md:my-5 md:rounded-sheet md:shadow-soft"
      >
        <div className="hero-grid pointer-events-none absolute inset-x-0 top-0 md:rounded-t-sheet" />
        <header className="sticky top-3 z-30 px-3 pt-3 sm:px-6">
          <div className="flex items-center gap-1 rounded-full bg-inverse px-2 py-1.5 text-inverse-fg shadow-soft sm:px-3">
            <a href="#top" className="flex min-h-11 items-center gap-2 rounded-full px-2">
              <Mark className="h-11 w-auto" />
              <span className="text-sm font-bold tracking-tight">Comicfox.</span>
            </a>
            <nav className="ml-3 hidden items-center gap-1 lg:flex" aria-label="Primary">
              {nav.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={
                    active === item.id
                      ? "rounded-full px-3 py-2 text-sm font-medium text-amber"
                      : "rounded-full px-3 py-2 text-sm font-medium text-inverse-fg"
                  }
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="ml-auto flex items-center">
              <ThemeButton />
              <a
                href="#contact"
                className="tap inline-flex min-h-11 items-center rounded-full bg-inverse-fg px-3 text-sm font-semibold text-inverse sm:px-4"
              >
                <span className="sm:hidden">Talk</span>
                <span className="hidden sm:inline">Let’s talk</span>
              </a>
              <button
                type="button"
                className="tap grid size-11 place-items-center rounded-full lg:hidden"
                aria-expanded={open}
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen((v) => !v)}
              >
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </div>
          {open ? (
            <nav
              className="mt-2 grid gap-1 rounded-3xl bg-inverse p-3 text-inverse-fg shadow-soft lg:hidden"
              aria-label="Mobile"
            >
              {nav.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="min-h-11 rounded-2xl px-3 py-2 text-base font-medium"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={`mailto:${email}`}
                className="mt-1 inline-flex min-h-11 items-center justify-center rounded-full bg-amber text-sm font-semibold text-amber-ink"
              >
                Let’s talk
              </a>
            </nav>
          ) : null}
        </header>

        <main>
          <Hero />
          <Marquee />
          <Stack />
          <Work />
          <Console />
          <About />
          <Contact />
        </main>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-6 text-sm text-muted sm:px-8">
          <p>© {new Date().getFullYear()} Comicfox</p>
          <p className="font-mono text-xs">// built to ship · email only</p>
        </footer>
      </div>
    </div>
  );
}
