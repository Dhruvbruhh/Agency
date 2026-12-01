"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/lib/convex/api";
import { Plus, Loader2, Trash2, ExternalLink, FileText, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { GlassCard, inputClass, PrimaryButton, statusBadge } from "@/components/admin/workspace";

const TASK_STATUSES = ["TODO", "IN_PROGRESS", "DONE"] as const;
const TASK_LABEL: Record<string, string> = { TODO: "To do", IN_PROGRESS: "In progress", DONE: "Done" };

export default function ProjectDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params.id as any;
  const projects = useQuery(api.projects.list);
  const tasks = useQuery(api.tasks.listByProject, { projectId: id });
  const files = useQuery(api.fileLinks.listByProject, { projectId: id });
  const createTask = useMutation(api.tasks.create);
  const setTaskStatus = useMutation(api.tasks.setStatus);
  const removeTask = useMutation(api.tasks.remove);
  const addFile = useMutation(api.fileLinks.create);
  const removeFile = useMutation(api.fileLinks.remove);
  const project = projects?.find((p) => p._id === id);
  const [taskTitle, setTaskTitle] = useState("");
  const [dragging, setDragging] = useState<string | null>(null);
  const [fileForm, setFileForm] = useState({ name: "", url: "", kind: "LINK" as "FILE" | "LINK" });
  const [savingFile, setSavingFile] = useState(false);

  const tasksByStatus = (status: string) => (tasks ?? []).filter((t) => t.status === status);

  async function submitTask() {
    if (!taskTitle.trim()) return;
    await createTask({ projectId: id, title: taskTitle.trim() });
    setTaskTitle("");
  }
  async function submitFile() {
    if (!fileForm.name.trim() || !fileForm.url.trim()) return;
    setSavingFile(true);
    try {
      await addFile({ projectId: id, name: fileForm.name.trim(), url: fileForm.url.trim(), kind: fileForm.kind });
      setFileForm({ name: "", url: "", kind: "LINK" });
    } finally { setSavingFile(false); }
  }

  if (project === undefined || tasks === undefined || files === undefined) {
    return <div className="p-8"><p className="font-sans text-sm text-steel">Loading…</p></div>;
  }

  return (
    <div className="p-8">
      <Link href="/admin/projects" className="inline-flex items-center gap-1.5 font-sans text-sm text-steel transition-colors hover:text-almost-white"><ArrowLeft className="size-4" /> Projects</Link>
      <div className="mt-3 flex items-center gap-3">
        <h1 className="font-sans text-2xl font-normal text-almost-white">{project.title}</h1>
        <span className={statusBadge(project.status)}>{project.status}</span>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="font-sans text-lg font-medium text-almost-white">Tasks</h2>
            <div className="flex items-center gap-2">
              <input className={cn(inputClass, "mt-0 w-56")} placeholder="New task..." value={taskTitle} onChange={(e) => setTaskTitle(e.target.value)} onKeyDown={(e) => e.key === "Enter" && submitTask()} />
              <PrimaryButton onClick={submitTask} disabled={!taskTitle.trim()}><Plus className="size-4" /></PrimaryButton>
            </div>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {TASK_STATUSES.map((status) => (
              <div key={status} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); const taskId = e.dataTransfer.getData("text/plain"); if (taskId) setTaskStatus({ id: taskId as any, status }); setDragging(null); }} className="rounded-[19.2px] border border-white/10 bg-white/[0.02] p-3">
                <p className="mb-2 px-1 font-sans text-xs font-medium uppercase tracking-wider text-steel">{TASK_LABEL[status]}</p>
                <div className="flex flex-col gap-2">
                  {tasksByStatus(status).map((task) => (
                    <div key={task._id} draggable onDragStart={(e) => { setDragging(task._id); e.dataTransfer.setData("text/plain", task._id); }} onDragEnd={() => setDragging(null)} className={cn("group flex items-start justify-between gap-2 rounded-[12px] border border-white/10 bg-near-black p-3", dragging === task._id && "opacity-40")}>
                      <div>
                        <p className="font-sans text-sm text-almost-white">{task.title}</p>
                        {task.assignee && <p className="mt-0.5 font-sans text-xs text-steel">{task.assignee}</p>}
                      </div>
                      <button onClick={() => removeTask({ id: task._id })} className="text-ash opacity-0 transition-opacity group-hover:opacity-100 hover:text-destructive" aria-label="Delete task"><Trash2 className="size-3.5" /></button>
                    </div>
                  ))}
                  {tasksByStatus(status).length === 0 && <p className="px-1 py-1 font-sans text-xs text-ash">Drag tasks here</p>}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-sans text-lg font-medium text-almost-white">Files &amp; Links</h2>
          <GlassCard className="mt-4">
            <div className="space-y-3">
              <input className={inputClass} placeholder="Name" value={fileForm.name} onChange={(e) => setFileForm({ ...fileForm, name: e.target.value })} />
              <input className={inputClass} placeholder="URL" value={fileForm.url} onChange={(e) => setFileForm({ ...fileForm, url: e.target.value })} />
              <div className="flex items-center gap-3">
                <select className={cn(inputClass, "mt-0 flex-1")} value={fileForm.kind} onChange={(e) => setFileForm({ ...fileForm, kind: e.target.value as "FILE" | "LINK" })}>
                  <option value="LINK">Link</option><option value="FILE">File</option>
                </select>
                <PrimaryButton onClick={submitFile} disabled={savingFile || !fileForm.name.trim() || !fileForm.url.trim()}>{savingFile ? <Loader2 className="size-4 animate-spin" /> : <Plus className="size-4" />}</PrimaryButton>
              </div>
            </div>
            <div className="mt-5 space-y-2">
              {files.length === 0 && <p className="font-sans text-xs text-steel">No files or links yet.</p>}
              {files.map((file) => (
                <div key={file._id} className="group flex items-center justify-between gap-2 rounded-[10px] border border-white/10 px-3 py-2">
                  <a href={file.url} target="_blank" rel="noopener noreferrer" className="flex min-w-0 items-center gap-2 font-sans text-sm text-almost-white hover:text-signal-violet">
                    {file.kind === "FILE" ? <FileText className="size-3.5 shrink-0" /> : <ExternalLink className="size-3.5 shrink-0" />}
                    <span className="truncate">{file.name}</span>
                  </a>
                  <button onClick={() => removeFile({ id: file._id })} className="text-ash opacity-0 transition-opacity group-hover:opacity-100 hover:text-destructive" aria-label="Remove"><Trash2 className="size-3.5" /></button>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
