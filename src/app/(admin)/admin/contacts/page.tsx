"use client";

import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/lib/convex/api";
import { Plus, Loader2, Trash2 } from "lucide-react";
import { GlassCard, Field, inputClass, PrimaryButton, GhostButton } from "@/components/admin/workspace";

const EMPTY = { name: "", email: "", phone: "", title: "", companyId: "" };

export default function ContactsPage() {
  const contacts = useQuery(api.contacts.list);
  const companies = useQuery(api.companies.list);
  const create = useMutation(api.contacts.create);
  const remove = useMutation(api.contacts.remove);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const companyName = (id?: string) => companies?.find((c) => c._id === id)?.name;

  async function submit() {
    if (!form.name.trim()) { setError("Name is required"); return; }
    setSaving(true); setError(null);
    try {
      await create({ name: form.name.trim(), email: form.email.trim() || undefined, phone: form.phone.trim() || undefined, title: form.title.trim() || undefined, companyId: (form.companyId as any) || undefined });
      setForm(EMPTY); setShowForm(false);
    } catch (e) { setError(e instanceof Error ? e.message : "Failed to create contact"); }
    finally { setSaving(false); }
  }

  return (
    <div className="p-8">
      <div className="flex items-start justify-between">
        <div><h1 className="font-sans text-2xl font-normal text-almost-white">Contacts</h1><p className="mt-1 font-sans text-sm text-steel">People you work with.</p></div>
        <PrimaryButton onClick={() => setShowForm((v) => !v)}><Plus className="size-4" /> New Contact</PrimaryButton>
      </div>

      {showForm && (
        <GlassCard className="mt-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Field label="Name"><input className={inputClass} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
            <Field label="Email"><input className={inputClass} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></Field>
            <Field label="Phone"><input className={inputClass} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></Field>
            <Field label="Title"><input className={inputClass} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></Field>
            <Field label="Company">
              <select className={inputClass} value={form.companyId} onChange={(e) => setForm({ ...form, companyId: e.target.value })}>
                <option value="">None</option>
                {(companies ?? []).map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
            </Field>
          </div>
          {error && <p className="mt-3 font-sans text-xs text-destructive">{error}</p>}
          <div className="mt-4 flex items-center gap-3">
            <PrimaryButton onClick={submit} disabled={saving}>{saving && <Loader2 className="size-4 animate-spin" />} Create contact</PrimaryButton>
            <GhostButton onClick={() => setShowForm(false)}>Cancel</GhostButton>
          </div>
        </GlassCard>
      )}

      <div className="mt-6 space-y-3">
        {contacts === undefined ? (<p className="font-sans text-sm text-steel">Loading…</p>)
        : contacts.length === 0 ? (<GlassCard><p className="font-sans text-sm text-steel">No contacts yet.</p></GlassCard>)
        : contacts.map((contact) => (
          <GlassCard key={contact._id} className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-sans text-sm font-medium text-almost-white">{contact.name}</span>
                {contact.title && <span className="font-sans text-xs text-steel">{contact.title}</span>}
              </div>
              <div className="mt-1 flex flex-wrap gap-x-4 gap-y-0.5 font-sans text-xs text-steel">
                {contact.email && <span>{contact.email}</span>}
                {contact.phone && <span>{contact.phone}</span>}
                {companyName(contact.companyId) && <span>{companyName(contact.companyId)}</span>}
              </div>
            </div>
            <button onClick={() => remove({ id: contact._id })} className="text-ash transition-colors hover:text-destructive" aria-label="Delete contact"><Trash2 className="size-4" /></button>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
