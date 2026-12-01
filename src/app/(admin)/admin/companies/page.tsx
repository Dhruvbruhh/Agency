"use client";

import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/lib/convex/api";
import { Plus, Loader2, Trash2, ExternalLink } from "lucide-react";
import { GlassCard, Field, inputClass, PrimaryButton, GhostButton } from "@/components/admin/workspace";

const EMPTY = { name: "", industry: "", website: "", notes: "" };

export default function CompaniesPage() {
  const companies = useQuery(api.companies.list);
  const deals = useQuery(api.deals.list);
  const create = useMutation(api.companies.create);
  const remove = useMutation(api.companies.remove);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const dealCount = (id: string) => (deals ?? []).filter((d) => d.companyId === id).length;

  async function submit() {
    if (!form.name.trim()) { setError("Name is required"); return; }
    setSaving(true); setError(null);
    try {
      await create({ name: form.name.trim(), industry: form.industry.trim() || undefined, website: form.website.trim() || undefined, notes: form.notes.trim() || undefined });
      setForm(EMPTY); setShowForm(false);
    } catch (e) { setError(e instanceof Error ? e.message : "Failed to create company"); }
    finally { setSaving(false); }
  }

  return (
    <div className="p-8">
      <div className="flex items-start justify-between">
        <div><h1 className="font-sans text-2xl font-normal text-almost-white">Companies</h1><p className="mt-1 font-sans text-sm text-steel">Clients and prospects, linked to deals.</p></div>
        <PrimaryButton onClick={() => setShowForm((v) => !v)}><Plus className="size-4" /> New Company</PrimaryButton>
      </div>

      {showForm && (
        <GlassCard className="mt-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name"><input className={inputClass} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
            <Field label="Industry"><input className={inputClass} value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })} /></Field>
            <Field label="Website"><input className={inputClass} value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} /></Field>
            <Field label="Notes"><input className={inputClass} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></Field>
          </div>
          {error && <p className="mt-3 font-sans text-xs text-destructive">{error}</p>}
          <div className="mt-4 flex items-center gap-3">
            <PrimaryButton onClick={submit} disabled={saving}>{saving && <Loader2 className="size-4 animate-spin" />} Create company</PrimaryButton>
            <GhostButton onClick={() => setShowForm(false)}>Cancel</GhostButton>
          </div>
        </GlassCard>
      )}

      <div className="mt-6 space-y-3">
        {companies === undefined ? (<p className="font-sans text-sm text-steel">Loading…</p>)
        : companies.length === 0 ? (<GlassCard><p className="font-sans text-sm text-steel">No companies yet.</p></GlassCard>)
        : companies.map((company) => (
          <GlassCard key={company._id} className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-sans text-sm font-medium text-almost-white">{company.name}</span>
                {company.industry && <span className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ash">{company.industry}</span>}
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-0.5 font-sans text-xs text-steel">
                {company.website && <a href={company.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-signal-violet hover:underline">{company.website} <ExternalLink className="size-3" /></a>}
                <span>{dealCount(company._id)} deal(s)</span>
                {company.notes && <span>{company.notes}</span>}
              </div>
            </div>
            <button onClick={() => remove({ id: company._id })} className="text-ash transition-colors hover:text-destructive" aria-label="Delete company"><Trash2 className="size-4" /></button>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
