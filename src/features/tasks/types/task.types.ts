export type Priority = 'High' | 'Medium' | 'Low';
export type Task = {
  id: string;
  title: string;
  category: string;
  due: string;
  priority: Priority;
  completed: boolean;
};
