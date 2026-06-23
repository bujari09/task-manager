export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: string; // ISO date string
}

export type TaskFilter = 'all' | 'active' | 'completed';

/** Fields the user can edit when creating a task. */
export type NewTaskInput = Pick<Task, 'title' | 'description'>;
