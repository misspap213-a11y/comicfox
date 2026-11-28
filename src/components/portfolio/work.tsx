import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { filters, projects, type Kind } from "./data";
import { SectionLabel } from "./mark";

export function Work() {
  const [kind, setKind] = useState<Kind>("All");
  const list = kind === "All" ? projects : projects.filter((p) => p.kind === kind);

  return (
    <section id="work" className="scroll-mt-28 px-4 py-14 sm:px-8 lg:px-10">
      <SectionLabel>Selected work</SectionLabel>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <h2 className="max-w-xl text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
          Files I actually <span className="text-amber">shipped</span>
        </h2>
        <p className="max-w-sm text-sm leading-relaxed text-muted">
          Seven builds. Two are on the public web. The rest run where the work actually is — a phone, a desktop, or a model.
        </p>
      </div>

      <div className="mt-6 flex gap-2 overflow-x-auto pb-1">
        {filters.map((item) => {
          const on = item === kind;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={on}
              onClick={() => setKind(item)}
              className={
                on
                  ? "tap shrink-0 rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper"
                  : "tap shrink-0 rounded-full border border-line bg-card px-4 py-2 text-sm font-medium text-ink"
              }
            >
              {item}
            </button>
          );
        })}
      </div>

      <ul className="mt-6 grid gap-4 md:grid-cols-2">
        {list.map((project) => (
          <li key={project.title}>
            <article className="flex h-full flex-col rounded-3xl border border-line bg-card p-5 shadow-card">
              <div className="flex items-center justify-between gap-3">
                <p className="truncate font-mono text-xs text-muted">{project.file}</p>
                <span className="shrink-0 font-mono text-xs text-amber">{project.n}</span>
              </div>
              <h3 className="mt-4 text-2xl font-bold tracking-tight text-ink">{project.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.summary}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tag) => (
                  <li key={tag} className="rounded-full bg-paper px-2.5 py-1 text-xs font-medium text-ink">
                    {tag}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-wider text-muted">{project.kind}</span>
                {project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="tap inline-flex min-h-11 items-center gap-2 rounded-full bg-amber px-3 py-1.5 text-sm font-semibold text-amber-ink"
                  >
                    Live
                    <ArrowUpRight className="size-4" />
                  </a>
                ) : (
                  <span className="font-mono text-xs text-muted">private build</span>
                )}
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
