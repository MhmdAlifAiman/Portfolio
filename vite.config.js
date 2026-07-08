import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  base: '/Portfolio/',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        resume: resolve(__dirname, 'resume.html'),
        goals: resolve(__dirname, 'goals.html'),
        skills: resolve(__dirname, 'skills.html'),
        eop: resolve(__dirname, 'eop.html'),
        eopRecaps: resolve(__dirname, 'eop-recaps.html'),
        eopVideos: resolve(__dirname, 'eop-videos.html'),
        eopProjects: resolve(__dirname, 'eop-projects.html'),
        eopReflections: resolve(__dirname, 'eop-reflections.html')
      }
    }
  }
});
