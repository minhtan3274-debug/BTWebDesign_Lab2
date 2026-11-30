import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useTasks } from '../context/useTasks';
import { TaskStatus } from '../types';
import { formatCurrency } from '../utils';

export const DetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getTaskById, deleteTask, updateTaskStatus } = useTasks();

  const task = id ? getTaskById(id) : undefined;

  if (!task) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 max-w-md w-full text-center">
          <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Không tìm thấy công việc</h2>
          <p className="text-sm text-slate-600 mb-6">
            Mã công việc <span className="font-mono font-semibold text-rose-600">{id}</span> không tồn tại hoặc đã bị xóa.
          </p>
          <Link
            to="/"
            className="inline-flex items-center px-4 py-2 text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded-xl transition shadow-sm"
          >
            Quay lại bảng Kanban
          </Link>
        </div>
      </div>
    );
  }

  const handleDelete = () => {
    if (window.confirm(`Bạn có chắc chắn muốn xóa công việc ${task.id}?`)) {
      deleteTask(task.id);
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center text-sm font-medium text-brand-700 hover:text-brand-800 bg-brand-50 hover:bg-brand-100 px-3 py-1.5 rounded-lg transition"
            aria-label="Quay lại bảng Kanban"
          >
            <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Về bảng Kanban
          </Link>
          <span className="text-xs font-mono font-bold text-slate-500">
            {task.id}
          </span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-200">
                {task.status}
              </span>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-700">
                Ưu tiên: {task.priority}
              </span>
              <span className="text-xs px-3 py-1 rounded-full bg-slate-100 text-slate-600">
                Phân loại: {task.category}
              </span>
            </div>
            <span className="text-xs text-slate-400">
              Ngày tạo: {task.createdAt}
            </span>
          </div>

          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
              {task.title}
            </h1>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
              Mô tả chi tiết công việc
            </h2>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-sm text-slate-700 leading-relaxed whitespace-pre-line">
              {task.description}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-3">
                Thông tin người phụ trách
              </h3>
              <div className="flex items-center space-x-3">
                <img
                  src={task.assignee.avatar}
                  alt={`Ảnh đại diện của ${task.assignee.name}`}
                  className="w-12 h-12 rounded-full object-cover border border-slate-200"
                />
                <div>
                  <p className="text-sm font-bold text-slate-900">{task.assignee.name}</p>
                  <p className="text-xs text-slate-500">{task.assignee.email}</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                  Ngân sách dự toán
                </h3>
                <p className="text-xl font-extrabold text-brand-700">
                  {formatCurrency(task.estimatedBudget)}
                </p>
              </div>
              <div className="mt-3 text-xs text-slate-600">
                Hạn chót: <strong className="text-slate-800">{task.dueDate}</strong>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-2">
              <label htmlFor="detail-status" className="text-xs font-bold text-slate-600">
                Đổi trạng thái:
              </label>
              <select
                id="detail-status"
                value={task.status}
                onChange={(e) => updateTaskStatus(task.id, e.target.value as TaskStatus)}
                className="text-xs py-1.5 px-3 rounded-lg border border-slate-300 bg-white font-medium text-slate-700 focus:ring-2 focus:ring-brand-500"
              >
                <option value="TODO">Cần làm (TODO)</option>
                <option value="IN_PROGRESS">Đang làm (IN_PROGRESS)</option>
                <option value="REVIEW">Đang duyệt (REVIEW)</option>
                <option value="DONE">Hoàn thành (DONE)</option>
              </select>
            </div>

            <button
              type="button"
              onClick={handleDelete}
              className="text-xs font-semibold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 px-4 py-2 rounded-xl transition"
              aria-label={`Xóa vĩnh viễn công việc ${task.title}`}
            >
              Xóa công việc này
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};
