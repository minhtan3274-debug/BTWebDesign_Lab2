import React, { useEffect, useRef, useState } from 'react';
import { Task, TaskPriority, TaskStatus } from '../types';
import { validateEmail } from '../utils';

interface CreateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (taskData: Omit<Task, 'id' | 'createdAt'>) => void;
}

export const CreateTaskModal: React.FC<CreateTaskModalProps> = ({
  isOpen,
  onClose,
  onAdd,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<TaskStatus>('TODO');
  const [priority, setPriority] = useState<TaskPriority>('MEDIUM');
  const [category, setCategory] = useState('Frontend');
  const [assigneeName, setAssigneeName] = useState('');
  const [assigneeEmail, setAssigneeEmail] = useState('');
  const [estimatedBudget, setEstimatedBudget] = useState(2000000);
  const [dueDate, setDueDate] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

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

    const timer = setTimeout(() => {
      const firstFocusable = modalRef.current?.querySelector<HTMLElement>(
        'input, select, textarea, button'
      );
      firstFocusable?.focus();
    }, 50);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      clearTimeout(timer);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMsg('Vui lòng nhập tiêu đề công việc.');
      return;
    }
    if (assigneeEmail && !validateEmail(assigneeEmail)) {
      setErrorMsg('Email người phụ trách không hợp lệ.');
      return;
    }

    onAdd({
      title,
      description: description.trim() || 'Không có mô tả chi tiết.',
      status,
      priority,
      category: category.trim() || 'Chung',
      assignee: {
        name: assigneeName.trim() || 'Thành viên mới',
        email: assigneeEmail.trim() || 'member@devmail.com',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
      },
      estimatedBudget: Number(estimatedBudget) || 0,
      dueDate: dueDate || new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
    });

    // Reset form
    setTitle('');
    setDescription('');
    setStatus('TODO');
    setPriority('MEDIUM');
    setCategory('Frontend');
    setAssigneeName('');
    setAssigneeEmail('');
    setEstimatedBudget(2000000);
    setDueDate('');
    setErrorMsg('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-modal-title"
    >
      <div
        ref={modalRef}
        className="bg-white rounded-2xl shadow-2xl max-w-xl w-full border border-slate-200 overflow-hidden transform transition-all flex flex-col max-h-[90vh]"
      >
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <h2 id="create-modal-title" className="text-lg font-bold text-slate-900">
            Thêm công việc mới vào Kanban
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 transition"
            aria-label="Đóng cửa sổ tạo mới (Esc)"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
          {errorMsg && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-lg" role="alert">
              {errorMsg}
            </div>
          )}

          <div>
            <label htmlFor="create-title" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Tiêu đề công việc <span className="text-rose-500">*</span>
            </label>
            <input
              id="create-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Nhập tiêu đề nhiệm vụ cần làm..."
              className="w-full text-sm px-3.5 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
            />
          </div>

          <div>
            <label htmlFor="create-desc" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Mô tả chi tiết
            </label>
            <textarea
              id="create-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Mô tả cụ thể yêu cầu của công việc..."
              className="w-full text-sm px-3.5 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label htmlFor="create-status" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Cột trạng thái
              </label>
              <select
                id="create-status"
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
              <label htmlFor="create-priority" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Độ ưu tiên
              </label>
              <select
                id="create-priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value as TaskPriority)}
                className="w-full text-sm px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
              >
                <option value="LOW">Thấp</option>
                <option value="MEDIUM">Vừa</option>
                <option value="HIGH">Cao</option>
              </select>
            </div>

            <div>
              <label htmlFor="create-category" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Phân loại
              </label>
              <input
                id="create-category"
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="VD: Frontend, UI/UX"
                className="w-full text-sm px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="create-name" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Người phụ trách
              </label>
              <input
                id="create-name"
                type="text"
                value={assigneeName}
                onChange={(e) => setAssigneeName(e.target.value)}
                placeholder="Nguyễn Văn A"
                className="w-full text-sm px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
              />
            </div>

            <div>
              <label htmlFor="create-email" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Email liên hệ
              </label>
              <input
                id="create-email"
                type="email"
                value={assigneeEmail}
                onChange={(e) => setAssigneeEmail(e.target.value)}
                placeholder="vana@devmail.com"
                className="w-full text-sm px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="create-budget" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Ngân sách dự toán (VND)
              </label>
              <input
                id="create-budget"
                type="number"
                min="0"
                step="500000"
                value={estimatedBudget}
                onChange={(e) => setEstimatedBudget(Number(e.target.value))}
                className="w-full text-sm px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
              />
            </div>

            <div>
              <label htmlFor="create-due-date" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Hạn hoàn thành
              </label>
              <input
                id="create-due-date"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full text-sm px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-end space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition"
              aria-label="Hủy tạo mới công việc"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded-xl transition shadow-sm"
              aria-label="Xác nhận thêm công việc mới"
            >
              Tạo công việc
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
