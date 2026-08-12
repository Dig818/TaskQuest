export interface Project {
  id: string;
  name: string;
  description?: string;
  icon?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectWithStats extends Project {
  taskCount: number;
  completedTaskCount: number;
  progress: number; // 0 to 1
}
