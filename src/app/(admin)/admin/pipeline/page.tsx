"use client";

import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/lib/convex/api";
import { Plus, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { GlassCard, Field, inputClass, PrimaryButton, GhostButton, formatCurrency, statusBadge } from "@/components/admin/workspace";

const STAGES = ["NEW", "CONTACTED", "PROPOSAL", "WON", "LOST"] as const;
const STAGE_LABEL: Record<string, string> = { NEW: "New", CONTACTED: "Contacted", PROPOSAL: "Proposal", WON: "Won", LOST: "Lost" };

export default function PipelinePage() {
  const deals = useQuery(api.deals.list);
  const create = useMutation(api.deals.create);
  const setStage = useMutation(api.deals.setStage);
  const [dragging, setDragging] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", value: "", owner: "" });
  const [saving, setSaving] = useState(false);

  const byStage = (stage: string) => (deals ?? []).filter((d) => d.stage === stage);

  async function submit() {
    if (!form.title.trim()) return;
    setSaving(true);
    try {
      await create({ title: form.title.trim(), stage: "NEW", value: form.value ? Number(form.value) : undefined, owner: form.owner.trim() || undefined });
      setForm({ title: "", value: "", owner: "" });
      setShowForm(false);
    } finally { setSaving(false); }
  }

  return (
    <div className="p-8">
      <div className="flex items-start justify-between">
        <div><h1 className="font-sans text-2xl font-normal text-almost-white">Deal Pipeline</h1><p className="mt-1 font-sans text-sm text-steel">Drag deals between stages to update their status.</p></div>
        <PrimaryButton onClick={() => setShowForm((v) => !v)}><Plus className="size-4" /> New Deal</PrimaryButton>
      </div>

      {showForm && (
        <GlassCard className="mt-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Deal title"><input className={inputClass} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Gym website build" /></Field>
            <Field label="Value (₹)"><input className={inputClass} type="number" value={form.value} onChange={(e) => setForm({ ...form, value: e.target.value })} placeholder="0" /></Field>
            <Field label="Owner"><input className={inputClass} value={form.owner} onChange={(e) => setForm({ ...form, owner: e.target.value })} placeholder="Who owns it?" /></Field>
          </div>
          <div className="mt-4 flex items-center gap-3">
            <PrimaryButton onClick={submit} disabled={saving}>{saving && <Loader2 className="size-4 animate-spin" />} Create deal</PrimaryButton>
            <GhostButton onClick={() => setShowForm(false)}>Cancel</GhostButton>
          </div>
        </GlassCard>
      )}

      <div className="mt-6 grid gap-4 md:grid-cols-3 xl:grid-cols-5">
        {STAGES.map((stage) => (
          <div key={stage} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); const id = e.dataTransfer.getData("text/plain"); if (id) setStage({ id: id as any, stage }); setDragging(null); }} className="flex flex-col rounded-[19.2px] border border-white/10 bg-white/[0.02] p-3">
            <div className="mb-3 flex items-center justify-between px-1">
              <span className="font-sans text-xs font-medium uppercase tracking-wider text-steel">{STAGE_LABEL[stage]}</span>
              <span className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[10px] text-ash">{byStage(stage).length}</span>
            </div>
            <div className="flex flex-col gap-2">
              {deals === undefined ? (<p className="font-sans text-xs text-steel">Loading…</p>)
              : byStage(stage).map((deal) => (
                <div key={deal._id} draggable onDragStart={(e) => { setDragging(deal._id); e.dataTransfer.setData("text/plain", deal._id); }} onDragEnd={() => setDragging(null)} className={cn("cursor-grab rounded-[14px] border border-white/10 bg-near-black p-3 transition-all", dragging === deal._id && "opacity-40")}>
                  <p className="font-sans text-sm font-medium text-almost-white">{deal.title}</p>
                  <div className="mt-1.5 flex items-center justify-between">
                    <span className="font-sans text-sm text-almost-white">{formatCurrency(deal.value)}</span>
                    {deal.owner && <span className="font-sans text-xs text-steel">{deal.owner}</span>}
                  </div>
                  <div className="mt-2"><span className={statusBadge(deal.stage)}>{deal.stage}</span></div>
                </div>
              ))}
              {deals !== undefined && byStage(stage).length === 0 && (<p className="px-1 py-2 font-sans text-xs text-ash">Drop deals here</p>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
