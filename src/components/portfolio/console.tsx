import { useEffect, useRef, useState, type FormEvent } from "react";
import { email, projects } from "./data";
import { SectionLabel } from "./mark";

type Line = { id: number; kind: "in" | "out"; text: string };

const intro: Line[] = [
  { id: 1, kind: "out", text: "comicfox lab — type help" },
  { id: 2, kind: "out", text: "whoami, stack, projects, degree, contact, theme, clear" },
];

function answer(raw: string): string {
  const cmd = raw.trim().toLowerCase();
  switch (cmd) {
    case "help":
      return "help · whoami · stack · projects · degree · contact · theme · clear · hire";
    case "whoami":
      return "Comicfox. Programmer. JavaScript, Python, C++, React Native. Computer Science, Tansian University, Umunya.";
    case "stack":
      return "JavaScript, Python, C++, React Native, Next.js, ethers.js, Ollama, machine learning.";
    case "projects":
      return projects.map((p) => `${p.n}  ${p.title} — ${p.kind}`).join("\n");
    case "degree":
      return "B.Sc. Computer Science, Tansian University, Umunya, Nigeria.";
    case "contact":
    case "email":
      return email;
    case "hire":
      return `Write ${email}. Tell me what has to be correct.`;
    case "theme":
      return "__theme__";
    case "clear":
      return "__clear__";
    case "sudo":
    case "sudo su":
      return "nice try. the fox is already root on this page.";
    case "ls":
      return projects.map((p) => p.file).join("   ");
    case "":
      return "";
    default:
      return `command not found: ${cmd}. try help.`;
  }
}

export function Console() {
  const [lines, setLines] = useState<Line[]>(intro);
  const [value, setValue] = useState("");
  const logRef = useRef<HTMLDivElement>(null);
  const seq = useRef(3);

  useEffect(() => {
    const node = logRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [lines]);

  function push(kind: Line["kind"], text: string) {
    const id = seq.current++;
    setLines((prev) => [...prev, { id, kind, text }].slice(-48));
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const cmd = value;
    setValue("");
    push("in", cmd.trim() || " ");
    const out = answer(cmd);
    if (out === "__clear__") {
      setLines([{ id: seq.current++, kind: "out", text: "cleared. type help." }]);
      return;
    }
    if (out === "__theme__") {
      const next = !document.documentElement.classList.contains("dark");
      document.documentElement.classList.toggle("dark", next);
      try {
        localStorage.setItem("cf-theme", next ? "dark" : "light");
      } catch {
        /* private mode */
      }
      push("out", next ? "theme → dark" : "theme → light");
      return;
    }
    if (out) push("out", out);
  }

  return (
    <section id="lab" className="scroll-mt-28 px-4 py-6 sm:px-8 lg:px-10">
      <SectionLabel>The lab</SectionLabel>
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
        Ask the <span className="text-amber">shell</span>
      </h2>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
        A tiny terminal with the real answers. No backend. It runs in the page, which is also how this site stays easy to host.
      </p>
      <div className="mt-5 overflow-hidden rounded-3xl bg-screen text-screen-fg shadow-soft">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <p className="font-mono text-xs text-screen-dim">comicfox@lab:~</p>
          <p className="font-mono text-xs text-amber">local</p>
        </div>
        <div ref={logRef} className="max-h-72 overflow-y-auto px-4 py-4 font-mono text-sm leading-6">
          {lines.map((line) => (
            <p key={line.id} className="whitespace-pre-wrap break-words">
              {line.kind === "in" ? (
                <>
                  <span className="text-amber">❯ </span>
                  <span>{line.text}</span>
                </>
              ) : (
                <span className="text-screen-dim">{line.text}</span>
              )}
            </p>
          ))}
        </div>
        <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-white/10 px-4 py-3">
          <label htmlFor="lab-cmd" className="font-mono text-sm text-amber">
            ❯
          </label>
          <input
            id="lab-cmd"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            placeholder="help"
            className="min-h-11 w-full bg-transparent font-mono text-sm text-screen-fg outline-none placeholder:text-screen-dim"
          />
        </form>
      </div>
    </section>
  );
}
