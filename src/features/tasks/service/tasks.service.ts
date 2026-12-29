import apiClient from "../../../services/api/apiClient";
import { Category, Priority, Task } from "../types/task.types";

function unwrap(payload: any): any {
  return payload?.data ?? payload;
}

function normalizePriority(p: any): Priority {
  const v = String(p ?? "").toLowerCase();
  return v === "high" || v === "medium" || v === "low" ? v : "medium";
}

function toTask(raw: any): Task {
  return {
    id: String(raw.id),
    title: raw.title ?? raw.name ?? "Untitled",
    description: raw.description ?? undefined,
    priority: normalizePriority(raw.priority),
    dueDate: raw.due_date ?? raw.dueDate ?? raw.deadline ?? null,
    completed: Boolean(raw.is_completed ?? raw.completed ?? raw.is_done ?? raw.done),
    completedAt: raw.completed_at ?? raw.completedAt ?? null,
    categoryId: raw.category_id ?? raw.categoryId ?? raw.category?.id ?? null,
    categoryName: raw.category_name ?? raw.categoryName ?? raw.category?.name ?? null,
  };
}

function toCategory(raw: any): Category {
  return {
    id: String(raw.id),
    name: raw.name ?? raw.title ?? "Category",
    color: raw.color ?? undefined,
  };
}

function toList(payload: any): any[] {
  const p = unwrap(payload);
  const list = Array.isArray(p)
    ? p
    : p?.tasks ?? p?.categories ?? p?.items ?? p?.results ?? p?.data ?? [];
  return Array.isArray(list) ? list : [];
}

export const tasksService = {
  async list(): Promise<Task[]> {
    const { data } = await apiClient.get("/tasks/");
    return toList(data).map(toTask);
  },

  async get(id: string): Promise<Task> {
    const { data } = await apiClient.get(`/tasks/${id}`);
    return toTask(unwrap(data));
  },

  async create(payload: {
    title: string;
    description?: string;
    priority: Priority;
    due_date: string;
    category_id?: string | number | null;
  }): Promise<Task> {
    const { data } = await apiClient.post("/tasks/", payload);
    return toTask(unwrap(data));
  },

  async update(
    id: string,
    payload: Partial<{
      title: string;
      description?: string;
      priority: Priority;
      due_date: string | null;
      category_id?: string | number | null;
    }>
  ): Promise<Task> {
    const { data } = await apiClient.put(`/tasks/${id}`, payload);
    return toTask(unwrap(data));
  },

  async remove(id: string): Promise<void> {
    await apiClient.delete(`/tasks/${id}`);
  },

  async complete(id: string): Promise<void> {
    await apiClient.patch(`/tasks/${id}/complete`);
  },

  async undo(id: string): Promise<void> {
    await apiClient.patch(`/tasks/${id}/undo`);
  },

  async completed(): Promise<Task[]> {
    const { data } = await apiClient.get("/tasks/completed/");
    return toList(data).map(toTask);
  },

  async getDayPlan(dateISO: string): Promise<Task[]> {
    const { data } = await apiClient.get(`/planner/daily?date=${dateISO}`);
    const p = unwrap(data);
    const list = Array.isArray(p) ? p : p?.tasks ?? p?.day?.tasks ?? p?.items ?? [];
    return (Array.isArray(list) ? list : []).map(toTask);
  },

  async getCategories(): Promise<Category[]> {
    const { data } = await apiClient.get("/categories/");
    return toList(data).map(toCategory);
  },

  async createCategory(name: string): Promise<Category> {
    const { data } = await apiClient.post("/categories/", { name });
    return toCategory(unwrap(data));
  },
};
