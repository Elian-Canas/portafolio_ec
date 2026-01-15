// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
  integrations: [icon()],
  vite: {
    plugins: [tailwindcss()]
  },
    server: {
    allowedHosts: ['726b4d292121.ngrok-free.app'], // ← Tu dominio de ngrok aquí
  },
});