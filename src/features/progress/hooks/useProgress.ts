import { useCallback, useEffect, useState } from "react";
import { progressService } from "../service/progress.service";
import { CompletedTask, ProgressStats } from "../types/progress.types";

export function useProgress() {
  const [stats, setStats] = useState<ProgressStats | null>(null);
  const [recentTasks, setRecentTasks] = useState<CompletedTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [statsResult, tasksResult] = await Promise.allSettled([
        progressService.getStats(),
        progressService.getCompletedTasks(),
      ]);

      if (statsResult.status === "fulfilled") {
        setStats(statsResult.value);
      } else {
        setError(
          statsResult.reason?.message ?? "Failed to load progress"
        );
      }

      if (tasksResult.status === "fulfilled") {
        setRecentTasks(tasksResult.value);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { stats, recentTasks, loading, error, refresh: load };
}
