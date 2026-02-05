"use client";

import { useMemo, useState } from "react";

const TO_EMAIL = "hello@c.studio";

function encodeMailto(value: string) {
  return encodeURIComponent(value).replace(/%0A/g, "%0D%0A");
}

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");

  const href = useMemo(() => {
    const subject = `[c.studio] Project inquiry — ${company || "New message"}`;
    const body = [
      `Name: ${name || "—"}`,
      `Email: ${email || "—"}`,
      `Company: ${company || "—"}`,
      "",
      message || "—"
    ].join("\n");

    return `mailto:${TO_EMAIL}?subject=${encodeMailto(subject)}&body=${encodeMailto(body)}`;
  }, [company, email, message, name]);

  return (
    <form className="grid gap-4" onSubmit={(e) => e.preventDefault()}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            Name
          </span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-11 rounded-lg border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted"
            placeholder="Your name"
            autoComplete="name"
          />
        </label>

        <label className="grid gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            Email
          </span>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-11 rounded-lg border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted"
            placeholder="you@company.com"
            autoComplete="email"
            inputMode="email"
          />
        </label>
      </div>

      <label className="grid gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
          Company (optional)
        </span>
        <input
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="h-11 rounded-lg border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted"
          placeholder="Company / team"
          autoComplete="organization"
        />
      </label>

      <label className="grid gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
          Message
        </span>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="min-h-[160px] resize-y rounded-lg border border-border bg-background px-3 py-3 text-sm leading-relaxed text-foreground placeholder:text-muted"
          placeholder="What are you building? What's blocked? What does success look like?"
        />
      </label>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <a
          href={href}
          className="inline-flex items-center justify-center rounded-md border border-border bg-foreground px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-background transition-colors hover:bg-accent"
        >
          Send email
        </a>
        <p className="text-xs leading-relaxed text-muted">
          The button opens your email client with a pre-filled message.
        </p>
      </div>
    </form>
  );
}

