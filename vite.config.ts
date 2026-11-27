import { defineConfig } from 'vite';

// base './': see the vite-react template.
export default defineConfig({
  base: './',
  build: { outDir: 'dist', assetsDir: 'assets' },
});
