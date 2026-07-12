"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FolderOpen, Plus, Clock, Star, Archive, Trash2, Copy, Pencil, Download } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useProjectStore } from "@/store/projectStore";
import {
  getAllProjects,
  deleteProject,
  duplicateProject,
  renameProject,
  archiveProject,
  toggleFavorite,
  setCurrentProjectId,
  exportProjectAsJSON,
} from "@/lib/storage";
import type { AppProject } from "@/types";
import toast from "react-hot-toast";

export default function DashboardPage() {
  const router = useRouter();
  const { setProject } = useProjectStore();
  const [projects, setProjects] = useState<AppProject[]>([]);
  const [showArchived, setShowArchived] = useState(false);
  const [search, setSearch] = useState("");
  const [renaming, setRenaming] = useState<string | null>(null);
  const [renameVal, setRenameVal] = useState("");

  useEffect(() => {
    setTimeout(() => {
      setProjects(getAllProjects());
    }, 0);
  }, []);

  const refresh = () => setProjects(getAllProjects());

  const handleOpen = (project: AppProject) => {
    setProject(project);
    setCurrentProjectId(project.id);
    router.push("/calculator");
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Delete this project? This cannot be undone.")) {
      deleteProject(id);
      refresh();
      toast.success("🗑️ Project deleted");
    }
  };

  const handleDuplicate = (id: string) => {
    duplicateProject(id);
    refresh();
    toast.success("📋 Project duplicated");
  };

  const handleRename = (id: string, name: string) => {
    renameProject(id, name);
    setRenaming(null);
    refresh();
    toast.success("✏️ Renamed");
  };

  const handleArchive = (id: string, archived: boolean) => {
    archiveProject(id, archived);
    refresh();
    toast.success(archived ? "📦 Archived" : "📤 Unarchived");
  };

  const handleFavorite = (id: string) => {
    toggleFavorite(id);
    refresh();
  };

  const handleExport = (project: AppProject) => {
    exportProjectAsJSON(project);
    toast.success("💾 Exported as JSON");
  };

  const filtered = projects
    .filter((p) => (showArchived ? p.isArchived : !p.isArchived))
    .filter((p) =>
      search
        ? p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.coupleInfo.brideName.toLowerCase().includes(search.toLowerCase()) ||
          p.coupleInfo.groomName.toLowerCase().includes(search.toLowerCase())
        : true
    )
    .sort((a, b) => {
      if (a.isFavorite && !b.isFavorite) return -1;
      if (!a.isFavorite && b.isFavorite) return 1;
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--gradient-bg)" }}>
      <Header />
      <main className="flex-1 pt-20 pb-8 px-4 max-w-screen-xl mx-auto w-full">
        <div className="flex items-center justify-between gap-4 mt-2 mb-6">
          <div>
            <h1 className="text-3xl font-bold" style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}>
              📁 Dashboard
            </h1>
            <p style={{ color: "var(--text-muted)" }} className="text-sm">
              {projects.filter(p => !p.isArchived).length} active projects
            </p>
          </div>
          <Link href="/create">
            <motion.button className="gold-btn flex items-center gap-2" whileHover={{ scale: 1.04 }}>
              <Plus size={18} />
              New Project
            </motion.button>
          </Link>
        </div>

        {/* Search & filter */}
        <div className="flex gap-3 mb-5">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects..."
            className="wedding-input flex-1 text-sm py-2"
          />
          <button
            onClick={() => setShowArchived(!showArchived)}
            className="px-4 py-2 rounded-xl text-sm transition-all"
            style={{
              background: showArchived ? "rgba(200,169,81,0.2)" : "var(--bg-glass)",
              border: "1px solid var(--border-color)",
              color: showArchived ? "var(--gold)" : "var(--text-secondary)",
            }}
          >
            <Archive size={15} className="inline mr-1" />
            Archived
          </button>
        </div>

        {filtered.length === 0 ? (
          <div className="glass-card p-16 text-center">
            <div className="text-6xl mb-4 opacity-30">💍</div>
            <h2 className="text-xl font-bold mb-2" style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}>
              {search ? "No projects found" : "No projects yet"}
            </h2>
            <p style={{ color: "var(--text-muted)" }} className="mb-6">
              {search ? "Try a different search" : "Create your first wedding project to get started"}
            </p>
            {!search && (
              <Link href="/create">
                <button className="gold-btn">Start Your First Wedding 💍</button>
              </Link>
            )}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-card p-5 flex flex-col gap-3"
              >
                {/* Name & favorite */}
                <div className="flex items-start justify-between">
                  {renaming === project.id ? (
                    <div className="flex-1 flex gap-2">
                      <input
                        value={renameVal}
                        onChange={(e) => setRenameVal(e.target.value)}
                        className="wedding-input text-sm py-1 flex-1"
                        autoFocus
                        onKeyDown={(e) => {
                          if (e.key === "Enter") handleRename(project.id, renameVal);
                          if (e.key === "Escape") setRenaming(null);
                        }}
                      />
                      <button onClick={() => handleRename(project.id, renameVal)} className="text-xs px-2 py-1 rounded-lg" style={{ background: "var(--gold)", color: "#1a0a00" }}>✓</button>
                    </div>
                  ) : (
                    <h3 className="font-bold text-base leading-tight flex-1" style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}>
                      {project.name}
                    </h3>
                  )}
                  <button onClick={() => handleFavorite(project.id)} className="text-xl shrink-0 transition-all">
                    {project.isFavorite ? "⭐" : "☆"}
                  </button>
                </div>

                {/* Couple */}
                <div className="flex items-center gap-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                  <span>
                    {project.coupleInfo.brideName || "Bride"} 💍{" "}
                    {project.coupleInfo.groomName || "Groom"}
                  </span>
                </div>

                {/* Stats */}
                <div className="flex gap-3 text-xs" style={{ color: "var(--text-muted)" }}>
                  <span>📦 {project.demands.length} demands</span>
                  <span>💰 {project.currency}</span>
                  {project.coupleInfo.weddingDate && (
                    <span>📅 {new Date(project.coupleInfo.weddingDate).toLocaleDateString()}</span>
                  )}
                </div>

                <div className="text-xs flex items-center gap-1" style={{ color: "var(--text-muted)" }}>
                  <Clock size={11} />
                  {new Date(project.updatedAt).toLocaleString()}
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-2 pt-2 border-t" style={{ borderColor: "var(--border-color)" }}>
                  <button onClick={() => handleOpen(project)} className="gold-btn text-xs py-1.5 px-3 flex items-center gap-1">
                    <FolderOpen size={13} /> Open
                  </button>
                  <button onClick={() => { setRenaming(project.id); setRenameVal(project.name); }}
                    className="text-xs px-2 py-1.5 rounded-lg hover:bg-white/10 transition-colors" style={{ color: "var(--text-muted)" }} title="Rename">
                    <Pencil size={13} />
                  </button>
                  <button onClick={() => handleDuplicate(project.id)}
                    className="text-xs px-2 py-1.5 rounded-lg hover:bg-white/10 transition-colors" style={{ color: "var(--text-muted)" }} title="Duplicate">
                    <Copy size={13} />
                  </button>
                  <button onClick={() => handleExport(project)}
                    className="text-xs px-2 py-1.5 rounded-lg hover:bg-white/10 transition-colors" style={{ color: "var(--text-muted)" }} title="Export JSON">
                    <Download size={13} />
                  </button>
                  <button onClick={() => handleArchive(project.id, !project.isArchived)}
                    className="text-xs px-2 py-1.5 rounded-lg hover:bg-white/10 transition-colors" style={{ color: "var(--text-muted)" }} title={project.isArchived ? "Unarchive" : "Archive"}>
                    <Archive size={13} />
                  </button>
                  <button onClick={() => handleDelete(project.id)}
                    className="text-xs px-2 py-1.5 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors" title="Delete">
                    <Trash2 size={13} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
