import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    target: "chrome103",
    assetsInlineLimit: 1e12,
  },
	plugins: [tailwindcss(), sveltekit()],
});
