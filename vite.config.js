import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  root: resolve(process.cwd(), 'frontend'),
  base: './',
  publicDir: false,
  build: {
    outDir: resolve(process.cwd(), 'static/orbinex/build'),
    emptyOutDir: true,
    sourcemap: false,
    target: 'es2022',
  },
  server: { port: 5173, strictPort: true },
});
