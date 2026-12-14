import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/hegel-atlas/' : '/',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
  },
});
