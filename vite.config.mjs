import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react()],
    define: {
      'process.env.VITE_TMDB_API_KEY': JSON.stringify(env.VITE_TMDB_API_KEY || ''),
      'process.env.REACT_APP_TMDB_API_KEY': JSON.stringify(env.REACT_APP_TMDB_API_KEY || ''),
    },
  };
});

