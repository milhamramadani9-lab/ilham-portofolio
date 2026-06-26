import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    base: '/ilham-portofolio/', // 👈 TAMBAHKAN BARIS INI (Ganti dengan nama repository GitHub kamu)
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      Hmr: process.env.DISABLE_HMR !== 'true',
      Watch: process.env.DISABLE_HMR === 'true' ? Null : {},
    },
  };
});