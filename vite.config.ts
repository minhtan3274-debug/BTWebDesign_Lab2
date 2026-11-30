/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/6651071067-lab2-kanban-task-manager/',
  test: {
    globals: true,
    environment: 'jsdom',
  },
});
