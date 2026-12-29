export interface ProgressStats {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  percent: number;
}

export interface CompletedTask {
  id: string;
  title: string;
  categoryName?: string | null;
  dueDate?: string | null;
  completedAt?: string | null;
}
