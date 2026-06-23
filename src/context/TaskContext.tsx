import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { fetchSampleTasks } from '../api/tasksApi';
import { taskStorage } from '../storage/taskStorage';
import { NewTaskInput, Task } from '../types/task';
import { generateId } from '../utils/id';

interface TaskContextValue {
  tasks: Task[];
  isLoading: boolean;
  isImporting: boolean;
  addTask: (input: NewTaskInput) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  getTaskById: (id: string) => Task | undefined;
  /** Fetches tasks from the public API and adds them. Returns how many were added. */
  importSampleTasks: () => Promise<number>;
}

const TaskContext = createContext<TaskContextValue | undefined>(undefined);

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isImporting, setIsImporting] = useState(false);

  // Load persisted tasks once on startup.
  useEffect(() => {
    let isMounted = true;

    taskStorage.load().then((stored) => {
      if (isMounted) {
        setTasks(stored);
        setIsLoading(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  // Persist tasks whenever they change (but not during the initial load).
  useEffect(() => {
    if (!isLoading) {
      taskStorage.save(tasks);
    }
  }, [tasks, isLoading]);

  const addTask = useCallback((input: NewTaskInput) => {
    const newTask: Task = {
      id: generateId(),
      title: input.title.trim(),
      description: input.description.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [newTask, ...prev]);
  }, []);

  const toggleTask = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }, []);

  const getTaskById = useCallback(
    (id: string) => tasks.find((task) => task.id === id),
    [tasks],
  );

  const importSampleTasks = useCallback(async () => {
    setIsImporting(true);
    try {
      const sampleTasks = await fetchSampleTasks();
      setTasks((prev) => [...sampleTasks, ...prev]);
      return sampleTasks.length;
    } finally {
      setIsImporting(false);
    }
  }, []);

  const value = useMemo<TaskContextValue>(
    () => ({
      tasks,
      isLoading,
      isImporting,
      addTask,
      toggleTask,
      deleteTask,
      getTaskById,
      importSampleTasks,
    }),
    [
      tasks,
      isLoading,
      isImporting,
      addTask,
      toggleTask,
      deleteTask,
      getTaskById,
      importSampleTasks,
    ],
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

/** Access the task store. Must be used inside a <TaskProvider>. */
export function useTasks(): TaskContextValue {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
}
