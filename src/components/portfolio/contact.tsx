import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { email } from "./data";
import { SectionLabel } from "./mark";

export function Contact() {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  function send(event: FormEvent) {
    event.preventDefault();
    if (!name.trim() || !note.trim()) {
      setError("Name and a short brief. That is enough.");
      return;
    }
    if (from.trim() && !from.includes("@")) {
      setError("That email does not look right.");
      return;
    }
    setError("");
    const subject = `Build brief from ${name.trim()}`;
    const body = `Name: ${name.trim()}\nEmail: ${from.trim() || "—"}\n\n${note.trim()}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section id="contact" className="scroll-mt-28 px-4 py-16 sm:px-8 lg:px-10">
      <SectionLabel>Contact</SectionLabel>
      <h2 className="mt-3 max-w-2xl text-4xl font-extrabold tracking-tight text-ink sm:text-6xl">
        Tell me what has to <span className="text-amber">be correct</span>.
      </h2>
      <p className="mt-3 text-sm text-muted">Email only. No phone on this page.</p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a href={`mailto:${email}`} className="text-lg font-semibold text-ink underline decoration-amber decoration-2 underline-offset-4">
          {email}
        </a>
        <button
          type="button"
          onClick={copyEmail}
          className="tap inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-card px-3 text-sm font-medium text-ink"
        >
          {copied ? <Check className="size-4 text-amber" /> : <Copy className="size-4" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      <form onSubmit={send} className="mt-8 grid max-w-xl gap-3" noValidate>
        <label className="grid gap-1 text-sm font-medium text-ink">
          Name
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Your name"
            autoComplete="name"
            className="min-h-12 rounded-2xl border border-line bg-card px-4 text-base text-ink outline-none"
          />
        </label>
        <label className="grid gap-1 text-sm font-medium text-ink">
          Your email
          <input
            value={from}
            onChange={(event) => setFrom(event.target.value)}
            placeholder="you@email.com"
            type="email"
            autoComplete="email"
            className="min-h-12 rounded-2xl border border-line bg-card px-4 text-base text-ink outline-none"
          />
        </label>
        <label className="grid gap-1 text-sm font-medium text-ink">
          The brief
          <textarea
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="What has to be correct?"
            rows={5}
            className="rounded-2xl border border-line bg-card px-4 py-3 text-base leading-relaxed text-ink outline-none"
          />
        </label>
        {error ? <p className="text-sm text-danger">{error}</p> : null}
        <button
          type="submit"
          className="tap inline-flex min-h-12 w-fit items-center gap-2 rounded-full bg-amber py-1 pl-5 pr-1 text-sm font-semibold text-amber-ink"
        >
          Send the brief
          <span className="grid size-9 place-items-center rounded-full bg-ink text-amber">
            <ArrowUpRight className="size-4" />
          </span>
        </button>
        <p className="text-xs text-muted">Opens your mail app. Nothing is stored on the site.</p>
      </form>
    </section>
  );
}
