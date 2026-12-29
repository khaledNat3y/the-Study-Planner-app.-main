import { useCallback, useEffect, useMemo, useState } from 'react';
import { tasksService } from '../service/tasks.service';
import { Category, Task, TaskFilter } from '../types/task.types';

export const TASK_FILTERS: TaskFilter[] = ['All', 'To do', 'In Progress', 'Completed'];

function toISODate(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function startOfWeek(d: Date) {
  const s = new Date(d);
  s.setDate(d.getDate() - d.getDay());
  s.setHours(0, 0, 0, 0);
  return s;
}

export function getWeekDays(selectedISO: string) {
  const base = startOfWeek(new Date());
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const iso = toISODate(d);
    return {
      iso,
      day: String(d.getDate()),
      weekday: d.toLocaleDateString([], { weekday: 'short' }),
      month: d.toLocaleDateString([], { month: 'short' }),
      selected: iso === selectedISO,
      isToday: iso === toISODate(new Date()),
    };
  });
}

function parseApiDate(value?: string | null): Date | null {
  if (!value) return null;
  const d = new Date(value.length === 10 ? `${value}T00:00:00` : value);
  return isNaN(d.getTime()) ? null : d;
}

function matchesFilter(task: Task, filter: TaskFilter) {
  switch (filter) {
    case 'All':
      return true;
    case 'To do':
      return !task.completed;
    case 'In Progress':
      return !task.completed && task.priority !== 'low';
    case 'Completed':
      return task.completed;
  }
}

export function formatDueDate(due?: string | null) {
  const date = parseApiDate(due);
  if (!date || !due) return 'No date';
  const hasTime = /T\d{2}:\d{2}/.test(due) || due.includes(' ');
  if (hasTime) {
    return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  }
  return date.toLocaleDateString([], { day: 'numeric', month: 'short' });
}

export function useTasks() {
  const [selectedDate, setSelectedDate] = useState(toISODate(new Date()));
  const [filter, setFilter] = useState<TaskFilter>('All');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [allTasks, setAllTasks] = useState<Task[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [completedTasks, setCompletedTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadBase = useCallback(async (): Promise<Task[] | null> => {
    const [tasksResult, categoriesResult] = await Promise.allSettled([
      tasksService.list(),
      tasksService.getCategories(),
    ]);
    if (tasksResult.status === 'fulfilled') {
      setAllTasks(tasksResult.value);
      return tasksResult.value;
    }
    setError(tasksResult.reason?.message ?? 'Failed to load tasks');
    if (categoriesResult.status === 'fulfilled') setCategories(categoriesResult.value);
    return null;
  }, []);

  const loadDay = useCallback(async (dateISO: string, fallbackTasks?: Task[] | null) => {
    try {
      const planned = await tasksService.getDayPlan(dateISO);
      if (planned.length > 0) {
        setTasks(planned);
        return;
      }
    } catch {
      // fall back to filtering the full task list
    }
    const source = fallbackTasks ?? allTasks;
    setTasks(
      source.filter(t => {
        const d = parseApiDate(t.dueDate);
        return !!d && toISODate(d) === dateISO;
      })
    );
  }, [allTasks]);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    const list = await loadBase();
    await loadDay(selectedDate, list);
    if (filter === 'Completed') {
      try {
        setCompletedTasks(await tasksService.completed());
      } catch {
        // keep previous completed list
      }
    }
    setLoading(false);
  }, [loadBase, loadDay, selectedDate, filter]);

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    loadDay(selectedDate);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDate]);

  useEffect(() => {
    if (filter === 'Completed') {
      tasksService.completed().then(setCompletedTasks).catch(() => {});
    }
  }, [filter]);

  const visibleTasks = useMemo(() => {
    const base = filter === 'Completed' ? completedTasks : tasks;
    return base.filter(t => matchesFilter(t, filter));
  }, [filter, completedTasks, tasks]);

  const toggleTask = useCallback(
    async (task: Task) => {
      setError(null);
      try {
        if (task.completed) await tasksService.undo(task.id);
        else await tasksService.complete(task.id);
        await refresh();
      } catch (e: any) {
        setError(e?.message ?? 'Could not update task');
      }
    },
    [refresh]
  );

  const deleteTask = useCallback(
    async (task: Task) => {
      setError(null);
      try {
        await tasksService.remove(task.id);
        await refresh();
      } catch (e: any) {
        setError(e?.message ?? 'Could not delete task');
      }
    },
    [refresh]
  );

  return {
    tasks: visibleTasks,
    categories,
    selectedDate,
    setSelectedDate,
    filter,
    setFilter,
    loading,
    error,
    refresh,
    toggleTask,
    deleteTask,
  };
}
