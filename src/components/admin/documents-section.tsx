"use client";

import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/lib/convex/api";
import { Plus, Loader2, Trash2, Printer, X, Eye } from "lucide-react";
import { GlassCard, Field, inputClass, PrimaryButton, GhostButton, formatCurrency, formatDate, statusBadge } from "@/components/admin/workspace";

type Kind = "PROPOSAL" | "INVOICE";
const STATUSES = ["DRAFT", "SENT", "PAID"] as const;

interface LineItem { description: string; quantity: string; unitPrice: string; }
const emptyLine: LineItem = { description: "", quantity: "1", unitPrice: "" };

export function DocumentsSection({ kind, title }: { kind: Kind; title: string }) {
  const docs = useQuery(api.documents.list, { kind });
  const companies = useQuery(api.companies.list);
  const create = useMutation(api.documents.create);
  const update = useMutation(api.documents.update);
  const remove = useMutation(api.documents.remove);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", number: "", companyId: "" });
  const [lines, setLines] = useState<LineItem[]>([emptyLine]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<any>(null);
  const label = kind === "PROPOSAL" ? "Proposal" : "Invoice";

  function addLine() { setLines([...lines, emptyLine]); }
  function updateLine(i: number, patch: Partial<LineItem>) { setLines(lines.map((l, idx) => (idx === i ? { ...l, ...patch } : l))); }
  function removeLine(i: number) { setLines(lines.filter((_, idx) => idx !== i)); }
  const total = lines.reduce((sum, l) => sum + (Number(l.quantity) || 0) * (Number(l.unitPrice) || 0), 0);

  async function submit() {
    const valid = lines.filter((l) => l.description.trim());
    if (!form.title.trim() || !form.number.trim() || valid.length === 0) { setError("Title, number and at least one line item are required"); return; }
    setSaving(true); setError(null);
    try {
      await create({ kind, title: form.title.trim(), number: form.number.trim(), companyId: (form.companyId as any) || undefined, lineItems: valid.map((l) => ({ description: l.description.trim(), quantity: Number(l.quantity) || 0, unitPrice: Number(l.unitPrice) || 0 })) });
      setForm({ title: "", number: "", companyId: "" }); setLines([emptyLine]); setShowForm(false);
    } catch (e) { setError(e instanceof Error ? e.message : "Failed to create"); }
    finally { setSaving(false); }
  }

  const companyName = (id?: string) => companies?.find((c) => c._id === id)?.name;

  return (
    <div className="p-8">
      <div className="flex items-start justify-between">
        <div><h1 className="font-sans text-2xl font-normal text-almost-white">{title}</h1><p className="mt-1 font-sans text-sm text-steel">Create, manage and print {label.toLowerCase()}s.</p></div>
        <PrimaryButton onClick={() => setShowForm((v) => !v)}><Plus className="size-4" /> New {label}</PrimaryButton>
      </div>

      {showForm && (
        <GlassCard className="mt-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Title"><input className={inputClass} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder={`${label} title`} /></Field>
            <Field label="Number"><input className={inputClass} value={form.number} onChange={(e) => setForm({ ...form, number: e.target.value })} placeholder="e.g. INV-2026-001" /></Field>
            <Field label="Company">
              <select className={inputClass} value={form.companyId} onChange={(e) => setForm({ ...form, companyId: e.target.value })}>
                <option value="">None</option>
                {(companies ?? []).map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
            </Field>
          </div>
          <div className="mt-5">
            <div className="flex items-center justify-between">
              <p className="font-sans text-sm font-medium text-almost-white">Line items</p>
              <GhostButton onClick={addLine}><Plus className="size-4" /> Add item</GhostButton>
            </div>
            <div className="mt-3 space-y-2">
              {lines.map((line, i) => (
                <div key={i} className="flex items-center gap-2">
                  <input className={inputClass} placeholder="Description" value={line.description} onChange={(e) => updateLine(i, { description: e.target.value })} />
                  <input className={cnInput("w-20")} type="number" placeholder="Qty" value={line.quantity} onChange={(e) => updateLine(i, { quantity: e.target.value })} />
                  <input className={cnInput("w-28")} type="number" placeholder="Unit price" value={line.unitPrice} onChange={(e) => updateLine(i, { unitPrice: e.target.value })} />
                  <button onClick={() => removeLine(i)} className="text-ash hover:text-destructive" aria-label="Remove item"><Trash2 className="size-4" /></button>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-sans text-sm text-steel">Total</span>
              <span className="font-sans text-lg font-medium text-almost-white">{formatCurrency(total)}</span>
            </div>
          </div>
          {error && <p className="mt-3 font-sans text-xs text-destructive">{error}</p>}
          <div className="mt-4 flex items-center gap-3">
            <PrimaryButton onClick={submit} disabled={saving}>{saving && <Loader2 className="size-4 animate-spin" />} Create {label}</PrimaryButton>
            <GhostButton onClick={() => setShowForm(false)}>Cancel</GhostButton>
          </div>
        </GlassCard>
      )}

      <div className="mt-6 space-y-3">
        {docs === undefined ? (<p className="font-sans text-sm text-steel">Loading…</p>)
        : docs.length === 0 ? (<GlassCard><p className="font-sans text-sm text-steel">No {label.toLowerCase()}s yet.</p></GlassCard>)
        : docs.map((doc) => (
          <GlassCard key={doc._id} className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <div className="min-w-[220px] flex-1">
              <div className="flex items-center gap-2">
                <span className="font-sans text-sm font-medium text-almost-white">{doc.title}</span>
                <span className={statusBadge(doc.status)}>{doc.status}</span>
              </div>
              <p className="mt-1 font-sans text-xs text-steel">{doc.number} · {companyName(doc.companyId) ?? "No company"} · {formatDate(doc.createdAt)}</p>
            </div>
            <div className="font-sans text-sm text-almost-white">{formatCurrency(doc.total)}</div>
            <select value={doc.status} onChange={(e) => update({ id: doc._id, status: e.target.value as (typeof STATUSES)[number] })} className="rounded-[6px] border border-white/15 bg-near-black px-2 py-1.5 font-sans text-xs text-almost-white focus:outline-none">
              {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <button onClick={() => setPreview(doc)} className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 font-sans text-xs text-almost-white transition-colors hover:border-white/30"><Eye className="size-3.5" /> View / Print</button>
            <button onClick={() => remove({ id: doc._id })} className="text-ash hover:text-destructive" aria-label="Delete"><Trash2 className="size-4" /></button>
          </GlassCard>
        ))}
      </div>

      {preview && (
        <div className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-black/70 p-6 backdrop-blur-sm" onClick={() => setPreview(null)}>
          <div id="print-area" className="w-full max-w-2xl rounded-[19.2px] bg-white p-10 text-black shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between">
              <div>
                <p className="font-sans text-xs font-medium uppercase tracking-[0.15em] text-stone-500">{label}</p>
                <h2 className="mt-1 font-sans text-2xl font-semibold">{preview.title}</h2>
                <p className="mt-1 font-sans text-sm text-stone-500">{preview.number}</p>
              </div>
              <div className="text-right"><p className="font-sans text-sm text-stone-500">VENTRIEE</p><p className="font-sans text-xs text-stone-400">ventriee.contact@gmail.com</p></div>
            </div>
            <div className="mt-6 flex items-center justify-between border-t pt-4">
              <p className="font-sans text-sm text-stone-600">{companyName(preview.companyId) ?? "Client"}</p>
              <p className="font-sans text-sm text-stone-600">{formatDate(preview.createdAt)}</p>
            </div>
            <table className="mt-6 w-full text-left text-sm">
              <thead><tr className="border-b font-medium text-stone-500"><th className="pb-2">Description</th><th className="pb-2 text-right">Qty</th><th className="pb-2 text-right">Unit price</th><th className="pb-2 text-right">Amount</th></tr></thead>
              <tbody>
                {preview.lineItems.map((li: any, i: number) => (
                  <tr key={i} className="border-b border-stone-100"><td className="py-2">{li.description}</td><td className="py-2 text-right">{li.quantity}</td><td className="py-2 text-right">{formatCurrency(li.unitPrice)}</td><td className="py-2 text-right">{formatCurrency(li.quantity * li.unitPrice)}</td></tr>
                ))}
              </tbody>
            </table>
            <div className="mt-4 flex items-center justify-end gap-6">
              <span className="font-sans text-sm text-stone-500">Total ({preview.status})</span>
              <span className="font-sans text-xl font-semibold">{formatCurrency(preview.total)}</span>
            </div>
            <div className="mt-8 flex items-center justify-end gap-3 no-print">
              <button onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 font-sans text-sm font-medium text-white"><Printer className="size-4" /> Print</button>
              <button onClick={() => setPreview(null)} className="inline-flex items-center gap-2 rounded-full border border-stone-300 px-5 py-2.5 font-sans text-sm text-stone-700"><X className="size-4" /> Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function cnInput(extra: string) { return `${inputClass} ${extra}`; }
