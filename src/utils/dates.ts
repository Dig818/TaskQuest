/**
 * Utility functions for formatting and manipulating dates in TaskFlow
 */

export function formatDate(isoString?: string): string {
  if (!isoString) return 'No due date';
  const date = new Date(isoString);
  if (isNaN(date.getTime())) return 'Invalid date';

  const today = new Date();
  const isToday =
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear();

  if (isToday) return 'Today';

  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);
  const isTomorrow =
    date.getDate() === tomorrow.getDate() &&
    date.getMonth() === tomorrow.getMonth() &&
    date.getFullYear() === tomorrow.getFullYear();

  if (isTomorrow) return 'Tomorrow';

  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined,
  });
}

export function getCurrentISOString(): string {
  return new Date().toISOString();
}
