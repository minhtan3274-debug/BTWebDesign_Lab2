import React from 'react';
import { Task, TaskPriority, TaskStatus } from '../types';
import { formatCurrency, truncateText } from '../utils';

interface TaskCardProps {
  task: Task;
  onOpenDetail: (task: Task) => void;
  onUpdateStatus: (id: string, newStatus: TaskStatus) => void;
  onDelete: (id: string) => void;
}

const priorityBadges: Record<TaskPriority, { label: string; className: string }> = {
  LOW: {
    label: 'Thấp',
    className: 'bg-slate-100 text-slate-700 border-slate-200',
  },
  MEDIUM: {
    label: 'Vừa',
    className: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  HIGH: {
    label: 'Cao',
    className: 'bg-rose-50 text-rose-800 border-rose-200',
  },
};

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onOpenDetail,
  onUpdateStatus,
  onDelete,
}) => {
  const badge = priorityBadges[task.priority];

  return (
    <article
      className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-200 p-4 flex flex-col justify-between group"
      aria-labelledby={`task-title-${task.id}`}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-xs font-semibold text-brand-700 bg-brand-50 px-2 py-0.5 rounded border border-brand-200 font-mono">
            {task.id}
          </span>
          <span
            className={`text-xs px-2 py-0.5 rounded-full font-medium border ${badge.className}`}
          >
            {badge.label}
          </span>
        </div>

        <h3
          id={`task-title-${task.id}`}
          onClick={() => onOpenDetail(task)}
          className="text-sm font-semibold text-slate-900 group-hover:text-brand-600 cursor-pointer transition line-clamp-2"
        >
          {task.title}
        </h3>

        <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
          {truncateText(task.description, 85)}
        </p>

        <div className="mt-3 flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
          <span className="inline-flex items-center font-medium text-slate-700">
            <svg className="w-3.5 h-3.5 mr-1 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {formatCurrency(task.estimatedBudget)}
          </span>
          <span className="text-slate-400">
            Hạn: {task.dueDate}
          </span>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <img
            src={task.assignee.avatar}
            alt={`Ảnh đại diện của ${task.assignee.name}`}
            className="w-7 h-7 rounded-full object-cover border border-slate-200"
            loading="lazy"
          />
          <span className="text-xs font-medium text-slate-700 truncate max-w-[90px]" title={task.assignee.name}>
            {task.assignee.name}
          </span>
        </div>

        <div className="flex items-center space-x-1">
          {/* Quick status change */}
          <label htmlFor={`quick-status-${task.id}`} className="sr-only">
            Đổi trạng thái {task.title}
          </label>
          <select
            id={`quick-status-${task.id}`}
            value={task.status}
            onChange={(e) => onUpdateStatus(task.id, e.target.value as TaskStatus)}
            className="text-xs py-1 px-1.5 border border-slate-200 rounded bg-slate-50 text-slate-700 focus:outline-none focus:ring-1 focus:ring-brand-500 cursor-pointer"
            aria-label={`Chuyển trạng thái cho ${task.title}`}
          >
            <option value="TODO">Cần làm</option>
            <option value="IN_PROGRESS">Đang làm</option>
            <option value="REVIEW">Đang duyệt</option>
            <option value="DONE">Hoàn thành</option>
          </select>

          {/* Delete icon button */}
          <button
            type="button"
            onClick={() => onDelete(task.id)}
            className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
            aria-label={`Xóa công việc ${task.title}`}
            title="Xóa công việc này"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
};
