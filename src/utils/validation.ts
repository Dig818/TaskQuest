export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

export function validateTaskTitle(title: string): ValidationResult {
  const trimmed = title.trim();
  if (!trimmed) {
    return { isValid: false, error: 'Task title is required.' };
  }
  if (trimmed.length > 150) {
    return { isValid: false, error: 'Task title cannot exceed 150 characters.' };
  }
  return { isValid: true };
}

export function validateProjectName(name: string): ValidationResult {
  const trimmed = name.trim();
  if (!trimmed) {
    return { isValid: false, error: 'Project name is required.' };
  }
  if (trimmed.length > 80) {
    return { isValid: false, error: 'Project name cannot exceed 80 characters.' };
  }
  return { isValid: true };
}
