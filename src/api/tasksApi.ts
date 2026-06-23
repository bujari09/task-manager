import { generateId } from '../utils/id';
import { Task } from '../types/task';

const API_URL = 'https://jsonplaceholder.typicode.com/todos';

interface ApiTodo {
  id: number;
  title: string;
  completed: boolean;
}

/**
 * Fetches a few sample todos from a public API (JSONPlaceholder) and maps
 * them to our local Task shape. Used by the "Import sample tasks" action so
 * the user can quickly populate the list.
 */
export async function fetchSampleTasks(limit = 5): Promise<Task[]> {
  const response = await fetch(`${API_URL}?_limit=${limit}`);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  const data: ApiTodo[] = await response.json();

  return data.map((todo) => ({
    id: generateId(),
    title: todo.title,
    description: 'Imported from public API',
    completed: todo.completed,
    createdAt: new Date().toISOString(),
  }));
}
