import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  root: resolve(process.cwd(), 'demo'),
  base: './',
  server: {
    host: '0.0.0.0',
    port: 4173,
    strictPort: true,
    fs: { allow: [process.cwd()] },
  },
});
