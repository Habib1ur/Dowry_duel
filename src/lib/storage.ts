// ============================================================
// Dowry Duel – LocalStorage Project Storage
// ============================================================

import { AppProject } from "@/types";

const STORAGE_KEY = "dowry-duel-projects";
const CURRENT_PROJECT_KEY = "dowry-duel-current-project";

export function getAllProjects(): AppProject[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveProject(project: AppProject): void {
  if (typeof window === "undefined") return;
  try {
    const projects = getAllProjects();
    const existingIndex = projects.findIndex((p) => p.id === project.id);
    const updated = { ...project, updatedAt: new Date().toISOString() };
    if (existingIndex >= 0) {
      projects[existingIndex] = updated;
    } else {
      projects.unshift(updated);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  } catch (err) {
    console.error("Failed to save project:", err);
  }
}

export function getProject(id: string): AppProject | null {
  const projects = getAllProjects();
  return projects.find((p) => p.id === id) || null;
}

export function deleteProject(id: string): void {
  if (typeof window === "undefined") return;
  const projects = getAllProjects().filter((p) => p.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

export function duplicateProject(id: string): AppProject | null {
  const original = getProject(id);
  if (!original) return null;
  const copy: AppProject = {
    ...original,
    id: crypto.randomUUID(),
    name: `${original.name} (Copy)`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  saveProject(copy);
  return copy;
}

export function renameProject(id: string, name: string): void {
  const projects = getAllProjects();
  const idx = projects.findIndex((p) => p.id === id);
  if (idx >= 0) {
    projects[idx].name = name;
    projects[idx].updatedAt = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  }
}

export function archiveProject(id: string, archived: boolean): void {
  const projects = getAllProjects();
  const idx = projects.findIndex((p) => p.id === id);
  if (idx >= 0) {
    projects[idx].isArchived = archived;
    projects[idx].updatedAt = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  }
}

export function toggleFavorite(id: string): void {
  const projects = getAllProjects();
  const idx = projects.findIndex((p) => p.id === id);
  if (idx >= 0) {
    projects[idx].isFavorite = !projects[idx].isFavorite;
    projects[idx].updatedAt = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  }
}

export function setCurrentProjectId(id: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(CURRENT_PROJECT_KEY, id);
}

export function getCurrentProjectId(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(CURRENT_PROJECT_KEY);
}

export function exportProjectAsJSON(project: AppProject): void {
  const json = JSON.stringify(project, null, 2);
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${project.name.replace(/\s+/g, "_")}_dowry_duel.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function importProjectFromJSON(json: string): AppProject | null {
  try {
    const project = JSON.parse(json) as AppProject;
    if (!project.id || !project.coupleInfo) {
      throw new Error("Invalid project format");
    }
    // Assign new ID to avoid conflicts
    const imported: AppProject = {
      ...project,
      id: crypto.randomUUID(),
      name: `${project.name} (Imported)`,
      updatedAt: new Date().toISOString(),
    };
    saveProject(imported);
    return imported;
  } catch {
    return null;
  }
}

export function exportProjectAsCSV(project: AppProject): void {
  const headers = [
    "ID",
    "Side",
    "Name",
    "Category",
    "Quantity",
    "Unit Price",
    "Total Price",
    "Priority",
    "Status",
    "Required",
    "Negotiable",
    "Recurring",
    "Notes",
  ];
  const rows = project.demands.map((d) => [
    d.id,
    d.side,
    `"${d.name}"`,
    d.category,
    d.quantity,
    d.unitPrice,
    d.totalPrice,
    d.priority,
    d.status,
    d.required,
    d.negotiable,
    d.recurring,
    `"${d.notes || ""}"`,
  ]);

  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${project.name.replace(/\s+/g, "_")}_demands.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
