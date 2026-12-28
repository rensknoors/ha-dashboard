/// <reference types="vitest" />
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react-swc';
import { URL, fileURLToPath } from 'node:url';
import svgr from 'vite-plugin-svgr';
import { defineConfig } from 'vitest/config';

// https://vitejs.dev/config/
export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    svgr({
      svgrOptions: { typescript: true },
      oxcOptions: { lang: 'tsx' },
    }),
  ],
  test: {
    // Worktrees live in .claude/worktrees and bring their own copy of the tests.
    dir: 'src',
    globals: true,
    environment: 'happy-dom',
  },
  resolve: {
    alias: {
      '@/': `${fileURLToPath(new URL('./src/', import.meta.url))}/`,
      '@fullcalendar/daygrid': 'fullcalendar/daygrid',
      '@fullcalendar/interaction': 'fullcalendar/interaction',
      '@fullcalendar/list': 'fullcalendar/list',
    },
  },
});
