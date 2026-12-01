import React, { useState, useMemo } from 'react';
import { useTasks } from '../context/useTasks';
import { Task, TaskPriority, TaskStatus } from '../types';
import { Header } from '../components/Header';
import { KanbanColumn } from '../components/KanbanColumn';
import { SearchAndFilter } from '../components/SearchAndFilter';
import { TaskModal } from '../components/TaskModal';
import { CreateTaskModal } from '../components/CreateTaskModal';

const COLUMNS: { status: TaskStatus; title: string }[] = [
  { status: 'TODO', title: 'Cần làm (To Do)' },
  { status: 'IN_PROGRESS', title: 'Đang thực hiện (In Progress)' },
  { status: 'REVIEW', title: 'Đang xem xét (Review)' },
  { status: 'DONE', title: 'Hoàn thành (Done)' },
];

export const ListPage: React.FC = () => {
  const { tasks, addTask, updateTask, updateTaskStatus, deleteTask, resetToDefault } = useTasks();

  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<TaskStatus | 'ALL'>('ALL');
  const [selectedPriority, setSelectedPriority] = useState<TaskPriority | 'ALL'>('ALL');

  // Modals state
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  // Mobile column active tab (cho responsive màn hình nhỏ)
  const [activeMobileColumn, setActiveMobileColumn] = useState<TaskStatus>('TODO');

  // Filter tasks logic
  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      // 1. Text Search matching title, description or assignee name
      const matchesSearch =
        searchTerm === '' ||
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.assignee.name.toLowerCase().includes(searchTerm.toLowerCase());

      // 2. Status matching
      const matchesStatus = selectedStatus === 'ALL' || task.status === selectedStatus;

      // 3. Priority matching
      const matchesPriority = selectedPriority === 'ALL' || task.priority === selectedPriority;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [tasks, searchTerm, selectedStatus, selectedPriority]);

  const handleOpenDetail = (task: Task) => {
    setSelectedTask(task);
    setIsDetailOpen(true);
  };

  const handleCloseDetail = () => {
    setIsDetailOpen(false);
    setSelectedTask(null);
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedStatus('ALL');
    setSelectedPriority('ALL');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-800">
      <Header
        onOpenCreateModal={() => setIsCreateOpen(true)}
        onResetData={resetToDefault}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Intro Banner */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-4">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Bảng Quản Lý Công Việc Kanban
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Theo dõi tiến độ, tổ chức nhiệm vụ và nâng cao hiệu suất làm việc nhóm.
            </p>
          </div>
          <div className="flex items-center space-x-2 text-xs font-semibold text-slate-600">
            <span className="bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">
              Tổng số việc: <span className="text-brand-700">{tasks.length}</span>
            </span>
          </div>
        </div>

        {/* Feature 1: Search & Filter */}
        <SearchAndFilter
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedStatus={selectedStatus}
          onStatusChange={setSelectedStatus}
          selectedPriority={selectedPriority}
          onPriorityChange={setSelectedPriority}
          onResetFilters={handleResetFilters}
          totalResults={filteredTasks.length}
        />

        {/* Mobile View Tab Selector (< 640px) */}
        <div className="sm:hidden mb-4 grid grid-cols-2 gap-2 bg-white p-2 rounded-xl border border-slate-200 shadow-sm">
          {COLUMNS.map(col => {
            const count = filteredTasks.filter(t => t.status === col.status).length;
            const isActive = activeMobileColumn === col.status;
            return (
              <button
                key={col.status}
                type="button"
                onClick={() => setActiveMobileColumn(col.status)}
                className={`min-h-[44px] py-2 px-2.5 rounded-lg text-xs font-bold transition flex items-center justify-between gap-1.5 text-left ${
                  isActive
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
                aria-label={`Chuyển xem cột ${col.title}`}
              >
                <span className="min-w-0 flex-1 leading-snug break-words">{col.title}</span>
                <span
                  className={`shrink-0 text-[10px] px-1.5 py-0.5 rounded-full ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Kanban Board Grid:
            - Mobile (< 640px): 1 cột (chỉ hiển thị cột activeMobileColumn)
            - Tablet (640px - 1024px): 2 cột
            - Desktop (> 1024px): 4 cột
        */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {COLUMNS.map(col => (
            <KanbanColumn
              key={col.status}
              status={col.status}
              title={col.title}
              tasks={filteredTasks.filter(t => t.status === col.status)}
              onOpenDetail={handleOpenDetail}
              onUpdateStatus={updateTaskStatus}
              onDelete={deleteTask}
            />
          ))}
        </div>

        {/* Mobile Single Column View */}
        <div className="sm:hidden">
          {COLUMNS.filter(col => col.status === activeMobileColumn).map(col => (
            <KanbanColumn
              key={col.status}
              status={col.status}
              title={col.title}
              tasks={filteredTasks.filter(t => t.status === col.status)}
              onOpenDetail={handleOpenDetail}
              onUpdateStatus={updateTaskStatus}
              onDelete={deleteTask}
            />
          ))}
        </div>
      </main>

      {/* Feature 3: Detail Modal with focus trap */}
      <TaskModal
        isOpen={isDetailOpen}
        onClose={handleCloseDetail}
        task={selectedTask}
        onSave={(id, updated) => {
          updateTask(id, updated);
          if (selectedTask) {
            setSelectedTask({ ...selectedTask, ...updated });
          }
        }}
        onDelete={deleteTask}
      />

      {/* Create Task Modal */}
      <CreateTaskModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onAdd={addTask}
      />
    </div>
  );
};
