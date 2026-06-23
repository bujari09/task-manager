import AsyncStorage from '@react-native-async-storage/async-storage';

import { Task } from '../types/task';

const STORAGE_KEY = '@task_manager/tasks';

/**
 * Thin wrapper around AsyncStorage so the rest of the app never deals
 * with serialization or storage keys directly.
 */
export const taskStorage = {
  async load(): Promise<Task[]> {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return [];
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as Task[]) : [];
    } catch (error) {
      console.warn('Failed to load tasks from storage:', error);
      return [];
    }
  },

  async save(tasks: Task[]): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.warn('Failed to save tasks to storage:', error);
    }
  },
};
