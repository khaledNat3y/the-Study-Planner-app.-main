import apiClient from "../../../services/api/apiClient";
import { HomeCategory, HomeOverview, HomeStats, HomeTask } from "../types/public.types";

function unwrap(payload: any): any {
  return payload?.data ?? payload;
}

function toList(payload: any): any[] {
  const p = unwrap(payload);
  const list = Array.isArray(p)
    ? p
    : p?.tasks ?? p?.categories ?? p?.items ?? p?.results ?? p?.data ?? [];
  return Array.isArray(list) ? list : [];
}

export const homeService = {
  async getOverview(): Promise<HomeOverview> {
    const [progressRes, categoriesRes, tasksRes, meRes] = await Promise.allSettled([
      apiClient.get("/progress/progress"),
      apiClient.get("/categories/"),
      apiClient.get("/tasks/"),
      apiClient.get("/auth/me"),
    ]);

    let stats: HomeStats = { totalTasks: 0, completedTasks: 0, pendingTasks: 0, percent: 0 };
    if (progressRes.status === "fulfilled") {
      const p = unwrap(progressRes.value.data) ?? {};
      const totalTasks = Number(p.total_tasks ?? p.total ?? p.totalTasks ?? 0);
      const completedTasks = Number(p.completed_tasks ?? p.completed ?? p.completedTasks ?? 0);
      stats = {
        totalTasks,
        completedTasks,
        pendingTasks: Number(p.pending_tasks ?? p.pending ?? p.pendingTasks ?? Math.max(totalTasks - completedTasks, 0)),
        percent: Number(
          p.percent ?? p.progress ?? p.percentage ??
            (totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0)
        ),
      };
    }

    const categories: HomeCategory[] =
      categoriesRes.status === "fulfilled"
        ? toList(categoriesRes.value.data).map((c: any) => ({
            id: String(c.id),
            name: c.name ?? c.title ?? "Category",
          }))
        : [];

    const tasks: HomeTask[] =
      tasksRes.status === "fulfilled"
        ? toList(tasksRes.value.data).map((t: any) => ({
            id: String(t.id),
            category_id: t.category_id ?? t.categoryId ?? t.category?.id ?? null,
            is_completed: Boolean(t.is_completed ?? t.completed ?? t.is_done ?? t.done),
          }))
        : [];

    let userName: string | null = null;
    if (meRes.status === "fulfilled") {
      const u = unwrap(meRes.value.data) ?? {};
      userName = u.name ?? u.full_name ?? u.fullName ?? u.username ?? u.email ?? null;
    }

    return {
      stats,
      categories,
      tasks,
      activeCount: tasks.filter(t => !t.is_completed).length,
      userName,
    };
  },
};
