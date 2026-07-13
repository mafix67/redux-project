import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite'; // 👈 Импортируем новый плагин

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // 👈 Подключаем его в плагины Vite
  ],
});