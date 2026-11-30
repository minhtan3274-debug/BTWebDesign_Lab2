export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'REVIEW' | 'DONE';
export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  category: string;
  assignee: {
    name: string;
    email: string;
    avatar: string;
  };
  estimatedBudget: number; // Tiền tệ để minh họa formatCurrency
  dueDate: string;
  createdAt: string;
}
