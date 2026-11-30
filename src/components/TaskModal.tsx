import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Task, TaskPriority, TaskStatus } from '../types';
import { formatCurrency, validateEmail } from '../utils';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  task: Task | null;
  onSave: (id: string, updated: Partial<Omit<Task, 'id' | 'createdAt'>>) => void;
  onDelete: (id: string) => void;
}

export const TaskModal: React.FC<TaskModalProps> = ({
  isOpen,
  onClose,
  task,
  onSave,
  onDelete,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const [isEditing, setIsEditing] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<TaskStatus>('TODO');
  const [priority, setPriority] = useState<TaskPriority>('MEDIUM');
  const [category, setCategory] = useState('');
  const [assigneeName, setAssigneeName] = useState('');
  const [assigneeEmail, setAssigneeEmail] = useState('');
  const [estimatedBudget, setEstimatedBudget] = useState(0);
  const [dueDate, setDueDate] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Sync form data when task changes
  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description);
      setStatus(task.status);
      setPriority(task.priority);
      setCategory(task.category);
      setAssigneeName(task.assignee.name);
      setAssigneeEmail(task.assignee.email);
      setEstimatedBudget(task.estimatedBudget);
      setDueDate(task.dueDate);
      setIsEditing(false);
      setErrorMsg('');
    }
  }, [task]);

  // Accessibility: Focus trap & Escape key handler
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Tab') {
        if (!modalRef.current) return;
        const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    // Auto focus first element
    const timer = setTimeout(() => {
      const firstFocusable = modalRef.current?.querySelector<HTMLElement>(
        'button, [href], input, select, textarea'
      );
      firstFocusable?.focus();
    }, 50);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      clearTimeout(timer);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !task) return null;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMsg('Tiêu đề công việc không được để trống.');
      return;
    }
    if (assigneeEmail && !validateEmail(assigneeEmail)) {
      setErrorMsg('Địa chỉ email người phụ trách không hợp lệ.');
      return;
    }

    onSave(task.id, {
      title,
      description,
      status,
      priority,
      category,
      assignee: {
        ...task.assignee,
        name: assigneeName || task.assignee.name,
        email: assigneeEmail || task.assignee.email,
      },
      estimatedBudget: Number(estimatedBudget) || 0,
      dueDate,
    });
    setIsEditing(false);
    setErrorMsg('');
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        ref={modalRef}
        className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full border border-slate-200 overflow-hidden transform transition-all flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-mono font-bold text-brand-700 bg-brand-100/70 px-2 py-0.5 rounded">
              {task.id}
            </span>
            <span className="text-xs text-slate-500">
              Tạo ngày: {task.createdAt}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <Link
              to={`/item/${task.id}`}
              className="text-xs text-brand-700 hover:text-brand-800 bg-brand-50 hover:bg-brand-100 px-2.5 py-1.5 rounded-lg font-medium transition inline-flex items-center"
              aria-label={`Mở trang chi tiết riêng cho ${task.title}`}
            >
              Mở trang chi tiết
              <svg className="w-3.5 h-3.5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </Link>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 transition"
              aria-label="Đóng cửa sổ chi tiết (Esc)"
              title="Đóng (Esc)"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Body content */}
        <div className="p-6 overflow-y-auto space-y-5">
          {errorMsg && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-lg" role="alert">
              {errorMsg}
            </div>
          )}

          {!isEditing ? (
            <div className="space-y-5">
              <div>
                <h2 id="modal-title" className="text-xl font-bold text-slate-900 leading-snug">
                  {task.title}
                </h2>
                <div className="flex flex-wrap items-center gap-2 mt-2">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 border border-brand-200">
                    Trạng thái: {task.status}
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                    Độ ưu tiên: {task.priority}
                  </span>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                    Phân loại: {task.category}
                  </span>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                  Mô tả công việc
                </h3>
                <p className="text-sm text-slate-700 bg-slate-50 p-3.5 rounded-xl border border-slate-100 leading-relaxed whitespace-pre-line">
                  {task.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-600 block mb-1">
                    Người phụ trách
                  </span>
                  <div className="flex items-center space-x-3 mt-1.5">
                    <img
                      src={task.assignee.avatar}
                      alt={`Ảnh chân dung của ${task.assignee.name}`}
                      className="w-10 h-10 rounded-full object-cover border border-slate-200"
                    />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{task.assignee.name}</p>
                      <p className="text-xs text-slate-500">{task.assignee.email}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-600 block mb-1">
                      Ngân sách dự toán
                    </span>
                    <p className="text-base font-bold text-brand-700">
                      {formatCurrency(task.estimatedBudget)}
                    </p>
                  </div>
                  <div className="mt-2 text-xs text-slate-500">
                    Hạn chót hoàn thành: <strong className="text-slate-700">{task.dueDate}</strong>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <form id="edit-task-form" onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <label htmlFor="edit-title" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Tiêu đề công việc <span className="text-rose-500">*</span>
                </label>
                <input
                  id="edit-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full text-sm px-3.5 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                />
              </div>

              <div>
                <label htmlFor="edit-desc" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Mô tả chi tiết
                </label>
                <textarea
                  id="edit-desc"
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full text-sm px-3.5 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label htmlFor="edit-status" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Trạng thái
                  </label>
                  <select
                    id="edit-status"
                    value={status}
                    onChange={(e) => setStatus(e.target.value as TaskStatus)}
                    className="w-full text-sm px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                  >
                    <option value="TODO">Cần làm (TODO)</option>
                    <option value="IN_PROGRESS">Đang làm (IN_PROGRESS)</option>
                    <option value="REVIEW">Đang duyệt (REVIEW)</option>
                    <option value="DONE">Hoàn thành (DONE)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="edit-priority" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Độ ưu tiên
                  </label>
                  <select
                    id="edit-priority"
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as TaskPriority)}
                    className="w-full text-sm px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                  >
                    <option value="LOW">Thấp (LOW)</option>
                    <option value="MEDIUM">Vừa (MEDIUM)</option>
                    <option value="HIGH">Cao (HIGH)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="edit-category" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Phân loại
                  </label>
                  <input
                    id="edit-category"
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full text-sm px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="edit-assignee-name" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Tên người phụ trách
                  </label>
                  <input
                    id="edit-assignee-name"
                    type="text"
                    value={assigneeName}
                    onChange={(e) => setAssigneeName(e.target.value)}
                    className="w-full text-sm px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                  />
                </div>

                <div>
                  <label htmlFor="edit-assignee-email" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Email người phụ trách
                  </label>
                  <input
                    id="edit-assignee-email"
                    type="email"
                    value={assigneeEmail}
                    onChange={(e) => setAssigneeEmail(e.target.value)}
                    className="w-full text-sm px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="edit-budget" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Dự toán chi phí (VND)
                  </label>
                  <input
                    id="edit-budget"
                    type="number"
                    min="0"
                    step="100000"
                    value={estimatedBudget}
                    onChange={(e) => setEstimatedBudget(Number(e.target.value))}
                    className="w-full text-sm px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                  />
                </div>

                <div>
                  <label htmlFor="edit-due-date" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Hạn chót hoàn thành
                  </label>
                  <input
                    id="edit-due-date"
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full text-sm px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                  />
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              if (window.confirm(`Bạn có chắc muốn xóa công việc ${task.id} không?`)) {
                onDelete(task.id);
                onClose();
              }
            }}
            className="text-xs font-semibold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 px-3 py-2 rounded-xl transition"
            aria-label={`Xóa thẻ công việc ${task.title}`}
          >
            Xóa công việc
          </button>

          <div className="flex items-center space-x-2">
            {!isEditing ? (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="text-xs font-semibold text-brand-700 hover:text-white hover:bg-brand-600 border border-brand-600 px-4 py-2 rounded-xl transition"
                aria-label="Chỉnh sửa thông tin công việc"
              >
                Chỉnh sửa
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="text-xs font-semibold text-slate-600 hover:bg-slate-200/60 px-4 py-2 rounded-xl transition"
                  aria-label="Hủy chỉnh sửa"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  form="edit-task-form"
                  className="text-xs font-semibold text-white bg-brand-600 hover:bg-brand-700 px-4 py-2 rounded-xl transition shadow-sm"
                  aria-label="Lưu các thay đổi của công việc"
                >
                  Lưu thay đổi
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
