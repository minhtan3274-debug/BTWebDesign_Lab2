import React from 'react';
import { TaskPriority, TaskStatus } from '../types';

interface SearchAndFilterProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedStatus: TaskStatus | 'ALL';
  onStatusChange: (status: TaskStatus | 'ALL') => void;
  selectedPriority: TaskPriority | 'ALL';
  onPriorityChange: (priority: TaskPriority | 'ALL') => void;
  onResetFilters: () => void;
  totalResults: number;
}

export const SearchAndFilter: React.FC<SearchAndFilterProps> = ({
  searchTerm,
  onSearchChange,
  selectedStatus,
  onStatusChange,
  selectedPriority,
  onPriorityChange,
  onResetFilters,
  totalResults,
}) => {
  return (
    <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm mb-6 space-y-4">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Search input with debounced value from parent */}
        <div className="relative flex-1">
          <label htmlFor="search-task" className="sr-only">
            Tìm kiếm công việc
          </label>
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            id="search-task"
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Tìm kiếm theo tiêu đề, mô tả hoặc tên người phụ trách..."
            className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-200 transition text-slate-900"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Status filter */}
          <div>
            <label htmlFor="filter-status" className="sr-only">
              Lọc theo trạng thái
            </label>
            <select
              id="filter-status"
              value={selectedStatus}
              onChange={(e) => onStatusChange(e.target.value as TaskStatus | 'ALL')}
              className="text-sm py-2.5 px-3 rounded-xl border border-slate-300 bg-white text-slate-700 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 transition cursor-pointer"
            >
              <option value="ALL">Tất cả trạng thái</option>
              <option value="TODO">Cần làm (TODO)</option>
              <option value="IN_PROGRESS">Đang làm (IN_PROGRESS)</option>
              <option value="REVIEW">Đang duyệt (REVIEW)</option>
              <option value="DONE">Hoàn thành (DONE)</option>
            </select>
          </div>

          {/* Priority filter */}
          <div>
            <label htmlFor="filter-priority" className="sr-only">
              Lọc theo mức độ ưu tiên
            </label>
            <select
              id="filter-priority"
              value={selectedPriority}
              onChange={(e) => onPriorityChange(e.target.value as TaskPriority | 'ALL')}
              className="text-sm py-2.5 px-3 rounded-xl border border-slate-300 bg-white text-slate-700 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 transition cursor-pointer"
            >
              <option value="ALL">Tất cả mức ưu tiên</option>
              <option value="HIGH">Ưu tiên cao</option>
              <option value="MEDIUM">Ưu tiên vừa</option>
              <option value="LOW">Ưu tiên thấp</option>
            </select>
          </div>

          {/* Reset Filters button */}
          {(searchTerm !== '' || selectedStatus !== 'ALL' || selectedPriority !== 'ALL') && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center text-xs font-semibold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 px-3 py-2.5 rounded-xl transition"
              aria-label="Xóa toàn bộ bộ lọc"
            >
              <svg className="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
              Xóa bộ lọc
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
        <span>
          Đang hiển thị <strong className="text-brand-700 font-semibold">{totalResults}</strong> công việc phù hợp
        </span>
        <span className="text-slate-400">
          Chủ đề: Quản lý công việc kiểu Kanban
        </span>
      </div>
    </div>
  );
};
