import { useMemo, useState } from 'react';
import { Task } from '../types/task.types';

// Local mock data: this hook does not call any API.
const initialTasks: Task[] = [
  { id: '1', title: 'Study React Native components', category: 'University', due: 'Today, 11:00 AM', priority: 'High', completed: false },
  { id: '2', title: 'Finish API integration notes', category: 'Project', due: 'Today, 03:00 PM', priority: 'Medium', completed: false },
  { id: '3', title: 'Review database lecture', category: 'University', due: 'Tomorrow', priority: 'Low', completed: true },
];

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const toggleTask = (id: string) => {
    setTasks(current => current.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const addTask = () => {
    const newTask: Task = {
      id: String(Date.now()),
      title: `New study task ${tasks.length + 1}`,
      category: 'Personal',
      due: 'Today',
      priority: 'Medium',
      completed: false,
    };
    setTasks(current => [newTask, ...current]);
  };

  const completedCount = useMemo(() => tasks.filter(task => task.completed).length, [tasks]);

  return { tasks, toggleTask, addTask, completedCount };
}
