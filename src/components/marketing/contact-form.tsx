"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Check } from "lucide-react";
import { GlassCard, Field, inputClass, PrimaryButton } from "@/components/admin/workspace";

const CONTACT_EMAIL = "ventriee.contact@gmail.com";

const EMPTY = { name: "", email: "", phone: "", service: "", message: "" };
const SERVICES = [
  "Custom website",
  "Gym website",
  "School website",
  "Restaurant website",
  "E-commerce store",
  "Portfolio",
  "Landing page",
  "SaaS / web app",
  "AI integration",
  "Something else",
];

export function ContactForm() {
  const router = useRouter();
  const [form, setForm] = useState(EMPTY);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      setError("Please add at least your name and email.");
      return;
    }
    setSending(true);
    setError(null);

    const subject = encodeURIComponent(`New project enquiry from ${form.name.trim()}`);
    const body = encodeURIComponent(
      [
        `Name: ${form.name.trim()}`,
        `Email: ${form.email.trim()}`,
        form.phone.trim() ? `Phone: ${form.phone.trim()}` : "",
        form.service ? `Needed: ${form.service}` : "",
        form.message.trim() ? `\nDetails:\n${form.message.trim()}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => router.push("/contact/thanks"), 800);
  }

  if (sent) {
    return (
      <GlassCard className="flex items-center gap-3">
        <span className="flex size-8 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
          <Check className="size-4" />
        </span>
        <p className="font-sans text-sm text-almost-white">Thanks — opening your email app…</p>
      </GlassCard>
    );
  }

  return (
    <GlassCard>
      <form onSubmit={submit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Name">
            <input
              className={inputClass}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your name"
              autoComplete="name"
            />
          </Field>
          <Field label="Email">
            <input
              className={inputClass}
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@company.com"
              autoComplete="email"
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Phone (optional)">
            <input
              className={inputClass}
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+91…"
              autoComplete="tel"
            />
          </Field>
          <Field label="What do you need?">
            <select className={inputClass} value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}>
              <option value="">Select…</option>
              {SERVICES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </Field>
        </div>

        <Field label="Project details">
          <textarea
            className={inputClass}
            rows={4}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Tell us about your project — goals, timeline, budget…"
          />
        </Field>

        {error && <p className="font-sans text-xs text-destructive">{error}</p>}

        <PrimaryButton type="submit" disabled={sending}>
          {sending && <Loader2 className="size-4 animate-spin" />}
          {sending ? "Preparing…" : "Send message"}
        </PrimaryButton>
      </form>
    </GlassCard>
  );
}
