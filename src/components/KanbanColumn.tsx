import React from 'react';
import { Task, TaskStatus } from '../types';
import { TaskCard } from './TaskCard';

interface KanbanColumnProps {
  status: TaskStatus;
  title: string;
  tasks: Task[];
  onOpenDetail: (task: Task) => void;
  onUpdateStatus: (id: string, newStatus: TaskStatus) => void;
  onDelete: (id: string) => void;
}

const statusHeaderColors: Record<TaskStatus, { badge: string; dot: string }> = {
  TODO: {
    badge: 'bg-slate-100 text-slate-700',
    dot: 'bg-slate-400',
  },
  IN_PROGRESS: {
    badge: 'bg-blue-50 text-blue-700',
    dot: 'bg-blue-500',
  },
  REVIEW: {
    badge: 'bg-purple-50 text-purple-700',
    dot: 'bg-purple-500',
  },
  DONE: {
    badge: 'bg-emerald-50 text-emerald-800',
    dot: 'bg-brand-600',
  },
};

export const KanbanColumn: React.FC<KanbanColumnProps> = ({
  status,
  title,
  tasks,
  onOpenDetail,
  onUpdateStatus,
  onDelete,
}) => {
  const headerStyle = statusHeaderColors[status];

  return (
    <section
      className="bg-slate-100/80 rounded-2xl p-4 flex flex-col min-h-[500px] border border-slate-200/80"
      aria-label={`Cột ${title}`}
    >
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200">
        <div className="flex items-center space-x-2">
          <span className={`w-2.5 h-2.5 rounded-full ${headerStyle.dot}`} aria-hidden="true" />
          <h2 className="text-sm font-bold text-slate-800 tracking-tight">
            {title}
          </h2>
        </div>
        <span
          className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${headerStyle.badge}`}
          aria-label={`${tasks.length} công việc`}
        >
          {tasks.length}
        </span>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto">
        {tasks.length === 0 ? (
          <div className="h-32 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center text-xs text-slate-600">
            Không có công việc nào
          </div>
        ) : (
          tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onOpenDetail={onOpenDetail}
              onUpdateStatus={onUpdateStatus}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </section>
  );
};
