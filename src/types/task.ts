export type TaskPriority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: TaskPriority;
  dueDate?: string;
  projectId?: string;
  createdAt: string;
  updatedAt: string;
}

export type TaskFilter = {
  completed?: boolean;
  priority?: TaskPriority;
  projectId?: string;
  searchQuery?: string;
  view?: 'inbox' | 'today' | 'upcoming' | 'completed' | 'all';
};

export type TaskSortOption = 'dueDate' | 'priority' | 'createdAt' | 'title';
