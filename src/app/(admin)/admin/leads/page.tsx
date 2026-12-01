"use client";

import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/lib/convex/api";
import { Plus, Loader2, Trash2, Mail, Phone } from "lucide-react";
import { GlassCard, Field, inputClass, PrimaryButton, GhostButton, formatCurrency, formatDate, statusBadge } from "@/components/admin/workspace";

const STATUSES = ["NEW", "CONTACTED", "QUALIFIED", "LOST"] as const;
const EMPTY = { source: "manual", name: "", email: "", phone: "", value: "", owner: "", notes: "", nextFollowUp: "" };

export default function LeadsPage() {
  const leads = useQuery(api.leads.list);
  const create = useMutation(api.leads.create);
  const update = useMutation(api.leads.update);
  const remove = useMutation(api.leads.remove);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    if (!form.name.trim()) { setError("Name is required"); return; }
    setSaving(true); setError(null);
    try {
      await create({ source: form.source || "manual", name: form.name.trim(), email: form.email.trim() || undefined, phone: form.phone.trim() || undefined, value: form.value ? Number(form.value) : undefined, owner: form.owner.trim() || undefined, notes: form.notes.trim() || undefined, nextFollowUp: form.nextFollowUp ? new Date(form.nextFollowUp).getTime() : undefined });
      setForm(EMPTY); setShowForm(false);
    } catch (e) { setError(e instanceof Error ? e.message : "Failed to create lead"); }
    finally { setSaving(false); }
  }

  return (
    <div className="p-8">
      <div className="flex items-start justify-between">
        <div><h1 className="font-sans text-2xl font-normal text-almost-white">Leads</h1><p className="mt-1 font-sans text-sm text-steel">Enquiries from the website form and manual entries.</p></div>
        <PrimaryButton onClick={() => setShowForm((v) => !v)}><Plus className="size-4" /> New Lead</PrimaryButton>
      </div>

      {showForm && (
        <GlassCard className="mt-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Field label="Name"><input className={inputClass} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Contact name" /></Field>
            <Field label="Email"><input className={inputClass} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" /></Field>
            <Field label="Phone"><input className={inputClass} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91…" /></Field>
            <Field label="Estimated value (₹)"><input className={inputClass} type="number" value={form.value} onChange={(e) => setForm({ ...form, value: e.target.value })} placeholder="0" /></Field>
            <Field label="Owner"><input className={inputClass} value={form.owner} onChange={(e) => setForm({ ...form, owner: e.target.value })} placeholder="Who owns this lead?" /></Field>
            <Field label="Next follow-up"><input className={inputClass} type="date" value={form.nextFollowUp} onChange={(e) => setForm({ ...form, nextFollowUp: e.target.value })} /></Field>
            <Field label="Notes" hint="Shown next to the lead"><textarea className={inputClass} rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></Field>
          </div>
          {error && <p className="mt-3 font-sans text-xs text-destructive">{error}</p>}
          <div className="mt-4 flex items-center gap-3">
            <PrimaryButton onClick={submit} disabled={saving}>{saving && <Loader2 className="size-4 animate-spin" />} Create lead</PrimaryButton>
            <GhostButton onClick={() => setShowForm(false)}>Cancel</GhostButton>
          </div>
        </GlassCard>
      )}

      <div className="mt-6 space-y-3">
        {leads === undefined ? (<p className="font-sans text-sm text-steel">Loading…</p>)
        : leads.length === 0 ? (<GlassCard><p className="font-sans text-sm text-steel">No leads yet. They will appear here when someone submits the website contact form or when you create one.</p></GlassCard>)
        : leads.map((lead) => (
          <GlassCard key={lead._id} className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <div className="min-w-[200px] flex-1">
              <div className="flex items-center gap-2">
                <span className="font-sans text-sm font-medium text-almost-white">{lead.name || "Unnamed lead"}</span>
                <span className={statusBadge(lead.status)}>{lead.status}</span>
                <span className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ash">{lead.source}</span>
              </div>
              {lead.email && <p className="mt-1 flex items-center gap-1.5 font-sans text-xs text-steel"><Mail className="size-3" /> {lead.email}</p>}
              {lead.phone && <p className="mt-0.5 flex items-center gap-1.5 font-sans text-xs text-steel"><Phone className="size-3" /> {lead.phone}</p>}
              {lead.notes && <p className="mt-1.5 max-w-xl font-sans text-xs leading-relaxed text-steel">{lead.notes}</p>}
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <div><p className="font-sans text-[10px] uppercase tracking-wider text-ash">Value</p><p className="font-sans text-sm text-almost-white">{formatCurrency(lead.value)}</p></div>
              <div><p className="font-sans text-[10px] uppercase tracking-wider text-ash">Next follow-up</p><p className="font-sans text-sm text-almost-white">{formatDate(lead.nextFollowUp)}</p></div>
              <label className="block">
                <span className="sr-only">Status</span>
                <select value={lead.status} onChange={(e) => update({ id: lead._id, status: e.target.value as (typeof STATUSES)[number] })} className="rounded-[6px] border border-white/15 bg-near-black px-2 py-1.5 font-sans text-xs text-almost-white focus:outline-none">
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </label>
              <button onClick={() => remove({ id: lead._id })} className="text-ash transition-colors hover:text-destructive" aria-label="Delete lead"><Trash2 className="size-4" /></button>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
