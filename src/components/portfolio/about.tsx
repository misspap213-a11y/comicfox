import { ArrowUpRight, Download } from "lucide-react";
import { SectionLabel } from "./mark";

const tags = ["Web apps", "Mobile", "Desktop", "Python", "Contracts", "ML"];

export function About() {
  return (
    <section id="about" className="scroll-mt-28 mt-10 bg-screen text-screen-fg">
      <div className="h-1 bg-amber" />
      <div className="grid items-center gap-10 px-4 py-14 sm:px-8 lg:grid-cols-2 lg:px-10">
        <div className="relative mx-auto w-full max-w-sm">
          <div className="flex min-h-96 flex-col justify-between rounded-3xl bg-amber p-6 text-amber-ink">
            <p className="font-mono text-xs">// portrait.png not found</p>
            <div>
              <p className="font-mono text-sm">class</p>
              <p className="text-5xl font-extrabold leading-none tracking-tight">Fox</p>
              <p className="mt-3 max-w-xs text-sm leading-relaxed">
                A programmer who would rather show the file than a headshot.
              </p>
            </div>
            <ul className="flex flex-wrap gap-2">
              {tags.map((tag, i) => (
                <li
                  key={tag}
                  className={
                    i % 2
                      ? "rounded-full bg-screen px-3 py-1.5 text-xs font-semibold text-screen-fg"
                      : "rounded-full bg-paper px-3 py-1.5 text-xs font-semibold text-ink"
                  }
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <SectionLabel tone="light">About me</SectionLabel>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Who is <span className="text-amber">Comicfox?</span>
          </h2>
          <div className="mt-5 max-w-xl space-y-4 text-sm leading-relaxed text-screen-dim sm:text-base">
            <p>
              I studied Computer Science at Tansian University, Umunya. I still like the part of the job where the system has to be right — not almost.
            </p>
            <p>
              JavaScript and React Native when a person has to touch it. C++ when it lives on the desktop and has to stay quick. Python when the work is a scan, a model, or a bot that does not get bored.
            </p>
            <p>Nigeria. Email if the thing you are building has state, money, or a model in it.</p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="/comicfox-cv.txt"
              download
              className="tap inline-flex min-h-12 items-center gap-2 rounded-full bg-amber py-1 pl-4 pr-1 text-sm font-semibold text-amber-ink"
            >
              <Download className="size-4" />
              Download CV
              <span className="grid size-9 place-items-center rounded-full bg-ink text-amber">
                <ArrowUpRight className="size-4" />
              </span>
            </a>
            <p className="font-mono text-lg italic text-amber">// comicfox</p>
          </div>
        </div>
      </div>
    </section>
  );
}
