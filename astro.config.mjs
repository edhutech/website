import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://edhutech.com',
  redirects: {
    '/trayectoria': '/sobre-mi',
  },
  integrations: [
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        return (
          pathname !== '/ui/' &&
          pathname !== '/ui' &&
          pathname !== '/404/' &&
          pathname !== '/404'
        );
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
