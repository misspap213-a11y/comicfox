import * as Accordion from "@radix-ui/react-accordion";
import { ArrowUpRight } from "lucide-react";
import { services } from "./data";
import { SectionLabel } from "./mark";

export function Stack() {
  return (
    <section id="stack" className="scroll-mt-28 px-4 py-14 sm:px-8 lg:px-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <SectionLabel>The stack</SectionLabel>
          <h2 className="mt-3 max-w-xl text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
            How I ship <span className="text-amber">real software</span>
          </h2>
        </div>
        <a
          href="#work"
          className="tap inline-flex min-h-11 items-center gap-2 rounded-full bg-amber py-1 pl-4 pr-1 text-sm font-semibold text-amber-ink"
        >
          See the work
          <span className="grid size-9 place-items-center rounded-full bg-ink text-amber">
            <ArrowUpRight className="size-4" />
          </span>
        </a>
      </div>

      <Accordion.Root type="single" defaultValue="web" collapsible className="mt-8 grid gap-3">
        {services.map((item) => (
          <Accordion.Item
            key={item.id}
            value={item.id}
            className="group overflow-hidden rounded-3xl bg-card text-ink shadow-card data-[state=open]:bg-screen data-[state=open]:text-screen-fg"
          >
            <Accordion.Header>
              <Accordion.Trigger className="tap flex min-h-16 w-full items-center gap-3 px-4 py-4 text-left sm:px-6">
                <span className="font-mono text-xs text-muted group-data-[state=open]:text-screen-dim">
                  {item.n}
                </span>
                <span className="hidden h-px min-w-6 flex-1 border-t border-dashed border-line group-data-[state=open]:border-white/20 sm:block" />
                <span className="flex-1 text-lg font-semibold tracking-tight sm:flex-none sm:text-xl">
                  {item.title}
                </span>
                <span className="ml-auto grid size-9 shrink-0 place-items-center rounded-full bg-amber text-amber-ink">
                  <ArrowUpRight className="size-4" />
                </span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="acc-content">
              <div className="px-4 pb-5 sm:px-6">
                <ul className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-white/15 px-3 py-1 text-xs text-screen-fg"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-screen-dim sm:text-base">
                  {item.body}
                </p>
              </div>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </section>
  );
}
