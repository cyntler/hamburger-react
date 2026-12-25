import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Keep the spaces between inline elements in the code examples.
  compressHTML: true,
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
    // The icons are imported from the parent package, which has its own React.
    resolve: { dedupe: ['react', 'react-dom'] },
  },
});
