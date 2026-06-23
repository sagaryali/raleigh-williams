import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        contact: resolve(__dirname, 'contact.html'),
        design: resolve(__dirname, 'design.html'),
        illustration: resolve(__dirname, 'illustration.html'),
        personalProjects: resolve(__dirname, 'personal-projects.html'),
        portfolio: resolve(__dirname, 'portfolio.html'),
        shop: resolve(__dirname, 'shop.html'),
        theTeam: resolve(__dirname, 'the-team.html'),
        wasserman: resolve(__dirname, 'wasserman.html'),
      },
    },
  },
});
