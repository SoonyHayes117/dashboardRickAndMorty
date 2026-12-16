import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Porta fixa documentada no README. Se a 5173 estiver ocupada, o Vite
// escolhe a próxima livre e mostra o endereço correto no terminal.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: 'localhost',
  },
  preview: {
    port: 4173,
    host: 'localhost',
  },
});
