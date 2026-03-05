import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    server: {
        port: 5173,
        allowedHosts: ['ffbe3847020a0ac1-144-48-49-108.serveousercontent.com'],
    },
});
