export interface HomeStats {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  percent: number;
}

export interface HomeCategory {
  id: string;
  name: string;
}

export interface HomeTask {
  id: string;
  category_id?: string | number | null;
  is_completed: boolean;
}

export interface HomeOverview {
  stats: HomeStats;
  categories: HomeCategory[];
  tasks: HomeTask[];
  activeCount: number;
  userName: string | null;
}
