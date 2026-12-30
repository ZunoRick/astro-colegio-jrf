// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
    // photoswipe se carga con import() dinámico: Vite lo descubre tarde, reoptimiza
    // y deja el chunk viejo (504 Outdated Optimize Dep). Se pre-empaqueta desde el inicio.
    optimizeDeps: {
      include: ['photoswipe', 'photoswipe/lightbox']
    }
  }
});
