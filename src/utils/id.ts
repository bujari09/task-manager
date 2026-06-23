/**
 * Generates a reasonably unique id without an extra dependency.
 * Good enough for local, on-device task ids.
 */
export function generateId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
