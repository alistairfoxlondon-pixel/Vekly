// Project persistence (localStorage). Isolated so it can be swapped for
// IndexedDB/cloud sync later without touching the editor.
export interface SavedPage { json: string; w: number; h: number }
export interface SavedProject {
  id: string; title: string; updated: number;
  pages: SavedPage[]; currentPage: number; uploads: string[];
}
const KEY = 'vekly-projects-v1';
export function listProjects(): SavedProject[] {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]') as SavedProject[]; } catch { return []; }
}
export function saveProject(p: SavedProject): SavedProject[] {
  const list = listProjects().filter((x) => x.id !== p.id);
  list.unshift(p);
  // Do not report a successful save when localStorage rejected the write (for
  // example, because uploaded data URLs exhausted the browser quota).
  localStorage.setItem(KEY, JSON.stringify(list.slice(0, 24)));
  return listProjects();
}
export function deleteProject(id: string) {
  localStorage.setItem(KEY, JSON.stringify(listProjects().filter((x) => x.id !== id)));
}
export const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36);
