// vite.config.js
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vitePluginRequire from "vite-plugin-require";


// https://vite.dev/config/
export default defineConfig({
    plugins: [vue(), vitePluginRequire.default()],
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src',
                import.meta.url)),
        },
    },
    server: {

        proxy: {
            '/uploads': {
                //target: 'https://gvibyequ.a2hosted.com', // Your backend URL for uploads
                target: 'https://api.insureflow.rw', // Your backend URL for uploads
                changeOrigin: true,
                rewrite: (path) => path.replace(/^\/uploads/, '/uploads'), // No change needed here
            },
            '/api': {
               // target: 'https://gvibyequ.a2hosted.com', // Your backend base URL (without /api)
                target: 'https://api.insureflow.rw', // Your backend base URL (without /api)
                changeOrigin: true,
                rewrite: (path) => path.replace(/^\/api/, ''), // Strip the /api prefix
            },
        },
    },
});