import apiClient from "../../../services/api/apiClient";
import { CompletedTask, ProgressStats } from "../types/progress.types";

function unwrap(payload: any): any {
  return payload?.data ?? payload;
}

function toCompletedTask(raw: any): CompletedTask {
  return {
    id: String(raw.id),
    title: raw.title ?? raw.name ?? "Untitled",
    categoryName: raw.category_name ?? raw.categoryName ?? raw.category?.name ?? null,
    dueDate: raw.due_date ?? raw.dueDate ?? raw.deadline ?? null,
    completedAt: raw.completed_at ?? raw.completedAt ?? raw.updated_at ?? null,
  };
}

export const progressService = {
  async getStats(): Promise<ProgressStats> {
    const { data } = await apiClient.get("/progress/progress");
    const p = unwrap(data) ?? {};

    const totalTasks = Number(p.total_tasks ?? p.total ?? p.totalTasks ?? 0);
    const completedTasks = Number(
      p.completed_tasks ?? p.completed ?? p.completedTasks ?? 0
    );
    const pendingTasks = Number(
      p.pending_tasks ?? p.pending ?? p.pendingTasks ?? Math.max(totalTasks - completedTasks, 0)
    );
    const percent = Number(
      p.percent ??
        p.progress ??
        p.percentage ??
        (totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0)
    );

    return { totalTasks, completedTasks, pendingTasks, percent };
  },

  async getCompletedTasks(): Promise<CompletedTask[]> {
    const { data } = await apiClient.get("/tasks/completed/");
    const payload = unwrap(data);
    const list = Array.isArray(payload)
      ? payload
      : payload?.tasks ?? payload?.items ?? payload?.results ?? payload?.data ?? [];

    return (Array.isArray(list) ? list : []).map(toCompletedTask);
  },
};
