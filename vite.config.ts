import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

// Relative base so the build works at any GitHub Pages path
// (user.github.io/repo/ or a custom domain) without changes.
export default defineConfig({
  base: './',
  plugins: [react()],
});
