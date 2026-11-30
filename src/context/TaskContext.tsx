import React, { useState, useEffect } from 'react';
import { Task, TaskStatus } from '../types';
import initialData from '../data/data.json';
import { TaskContext } from './useTasks';

const STORAGE_KEY = '6651071067_KANBAN_TASKS';

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed as Task[];
        }
      }
    } catch (e) {
      console.error('Không thể đọc dữ liệu từ localStorage:', e);
    }
    return initialData as Task[];
  });

  // Đồng bộ hóa tức thì vào localStorage khi tasks thay đổi
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (e) {
      console.error('Lỗi khi lưu dữ liệu vào localStorage:', e);
    }
  }, [tasks]);

  const addTask = (taskData: Omit<Task, 'id' | 'createdAt'>): Task => {
    const nextNumber = tasks.length + 1001;
    const newTask: Task = {
      ...taskData,
      id: `TASK-${nextNumber}`,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setTasks(prev => [newTask, ...prev]);
    return newTask;
  };

  const updateTask = (id: string, updatedFields: Partial<Omit<Task, 'id' | 'createdAt'>>) => {
    setTasks(prev =>
      prev.map(task => (task.id === id ? { ...task, ...updatedFields } : task))
    );
  };

  const updateTaskStatus = (id: string, newStatus: TaskStatus) => {
    setTasks(prev =>
      prev.map(task => (task.id === id ? { ...task, status: newStatus } : task))
    );
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const getTaskById = (id: string): Task | undefined => {
    return tasks.find(task => task.id === id);
  };

  const resetToDefault = () => {
    setTasks(initialData as Task[]);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        updateTask,
        updateTaskStatus,
        deleteTask,
        getTaskById,
        resetToDefault,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};
