import { defineConfig } from 'vitest/config';
import { svelte } from '@sveltejs/vite-plugin-svelte';

export default defineConfig({
    plugins: [svelte()], // 👈 enables Svelte syntax support
    test: {
        environment: 'happy-dom',
        globals: true,
        include: ['src/__tests__/**/*.test.{js,ts}'],
    },
});
