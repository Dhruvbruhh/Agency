"use client";

import Link from "next/link";
import { useQuery } from "convex/react";
import { api } from "@/lib/convex/api";
import { ChevronRight } from "lucide-react";
import { GlassCard, statusBadge } from "@/components/admin/workspace";

export default function ProjectsPage() {
  const projects = useQuery(api.projects.list);

  return (
    <div className="p-8">
      <h1 className="font-sans text-2xl font-normal text-almost-white">Projects</h1>
      <p className="mt-1 font-sans text-sm text-steel">Client projects with tasks and files.</p>

      <div className="mt-6 space-y-3">
        {projects === undefined ? (<p className="font-sans text-sm text-steel">Loading…</p>)
        : projects.length === 0 ? (<GlassCard><p className="font-sans text-sm text-steel">No projects yet.</p></GlassCard>)
        : projects.map((project) => (
          <Link key={project._id} href={`/admin/projects/${project._id}`}>
            <GlassCard className="flex items-center justify-between transition-colors hover:border-signal-violet/40">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-sans text-sm font-medium text-almost-white">{project.title}</span>
                  <span className={statusBadge(project.status)}>{project.status}</span>
                </div>
                {project.challenge && <p className="mt-1 font-sans text-xs text-steel line-clamp-1">{project.challenge}</p>}
              </div>
              <ChevronRight className="size-4 text-ash" />
            </GlassCard>
          </Link>
        ))}
      </div>
    </div>
  );
}
