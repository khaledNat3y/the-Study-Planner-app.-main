export type Priority = 'high' | 'medium' | 'low';

export type Task = {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  dueDate?: string | null;
  completed: boolean;
  completedAt?: string | null;
  categoryId?: string | number | null;
  categoryName?: string | null;
};

export type Category = {
  id: string;
  name: string;
  color?: string;
};

export type TaskFilter = 'All' | 'To do' | 'In Progress' | 'Completed';
