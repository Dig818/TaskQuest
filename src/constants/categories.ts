export type ViewCategory = 'inbox' | 'today' | 'upcoming' | 'completed' | 'projects';

export interface CategoryInfo {
  id: ViewCategory;
  label: string;
  iconName: string;
  description: string;
}

export const TASK_VIEWS: CategoryInfo[] = [
  {
    id: 'inbox',
    label: 'Inbox',
    iconName: 'inbox',
    description: 'All unorganized and active tasks',
  },
  {
    id: 'today',
    label: 'Today',
    iconName: 'sun',
    description: 'Tasks due today',
  },
  {
    id: 'upcoming',
    label: 'Upcoming',
    iconName: 'calendar',
    description: 'Scheduled tasks for future dates',
  },
  {
    id: 'completed',
    label: 'Completed',
    iconName: 'check-circle',
    description: 'Archive of finished tasks',
  },
  {
    id: 'projects',
    label: 'Projects',
    iconName: 'folder',
    description: 'Tasks grouped by project',
  },
];
