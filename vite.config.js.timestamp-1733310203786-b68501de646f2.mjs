// vite.config.js
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "file:///C:/Xammp/htdocs/Mua_Insurance/frontend/node_modules/vite/dist/node/index.js";
import vue from "file:///C:/Xammp/htdocs/Mua_Insurance/frontend/node_modules/@vitejs/plugin-vue/dist/index.mjs";
import vitePluginRequire from "file:///C:/Xammp/htdocs/Mua_Insurance/frontend/node_modules/vite-plugin-require/dist/index.js";
var __vite_injected_original_import_meta_url = "file:///C:/Xammp/htdocs/Mua_Insurance/frontend/vite.config.js";
var vite_config_default = defineConfig({
  plugins: [
    vue(),
    vitePluginRequire.default()
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL(
        "./src",
        __vite_injected_original_import_meta_url
      ))
    }
  },
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:3002",
        // Your backend server URL
        changeOrigin: true,
        secure: false
        // If using HTTPS, set to true
      }
    }
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcuanMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJDOlxcXFxYYW1tcFxcXFxodGRvY3NcXFxcTXVhX0luc3VyYW5jZVxcXFxmcm9udGVuZFwiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiQzpcXFxcWGFtbXBcXFxcaHRkb2NzXFxcXE11YV9JbnN1cmFuY2VcXFxcZnJvbnRlbmRcXFxcdml0ZS5jb25maWcuanNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL0M6L1hhbW1wL2h0ZG9jcy9NdWFfSW5zdXJhbmNlL2Zyb250ZW5kL3ZpdGUuY29uZmlnLmpzXCI7Ly8gdml0ZS5jb25maWcuanNcbmltcG9ydCB7IGZpbGVVUkxUb1BhdGgsIFVSTCB9IGZyb20gJ25vZGU6dXJsJ1xuaW1wb3J0IHsgZGVmaW5lQ29uZmlnIH0gZnJvbSAndml0ZSdcbmltcG9ydCB2dWUgZnJvbSAnQHZpdGVqcy9wbHVnaW4tdnVlJ1xuaW1wb3J0IHZpdGVQbHVnaW5SZXF1aXJlIGZyb20gXCJ2aXRlLXBsdWdpbi1yZXF1aXJlXCI7XG5cblxuLy8gaHR0cHM6Ly92aXRlLmRldi9jb25maWcvXG5leHBvcnQgZGVmYXVsdCBkZWZpbmVDb25maWcoe1xuICAgIHBsdWdpbnM6IFt2dWUoKSxcbiAgICAgICAgdml0ZVBsdWdpblJlcXVpcmUuZGVmYXVsdCgpLFxuICAgIF0sXG5cbiAgICByZXNvbHZlOiB7XG4gICAgICAgIGFsaWFzOiB7XG4gICAgICAgICAgICAnQCc6IGZpbGVVUkxUb1BhdGgobmV3IFVSTCgnLi9zcmMnLFxuICAgICAgICAgICAgICAgIGltcG9ydC5tZXRhLnVybCkpXG4gICAgICAgIH1cbiAgICB9LFxuICAgIHNlcnZlcjoge1xuICAgICAgICBwcm94eToge1xuICAgICAgICAgICAgJy9hcGknOiB7XG4gICAgICAgICAgICAgICAgdGFyZ2V0OiAnaHR0cDovL2xvY2FsaG9zdDozMDAwJywgLy8gWW91ciBiYWNrZW5kIHNlcnZlciBVUkxcbiAgICAgICAgICAgICAgICBjaGFuZ2VPcmlnaW46IHRydWUsXG4gICAgICAgICAgICAgICAgc2VjdXJlOiBmYWxzZSwgLy8gSWYgdXNpbmcgSFRUUFMsIHNldCB0byB0cnVlXG4gICAgICAgICAgICB9LFxuICAgICAgICB9LFxuICAgIH0sXG5cbn0pIl0sCiAgIm1hcHBpbmdzIjogIjtBQUNBLFNBQVMsZUFBZSxXQUFXO0FBQ25DLFNBQVMsb0JBQW9CO0FBQzdCLE9BQU8sU0FBUztBQUNoQixPQUFPLHVCQUF1QjtBQUorSixJQUFNLDJDQUEyQztBQVE5TyxJQUFPLHNCQUFRLGFBQWE7QUFBQSxFQUN4QixTQUFTO0FBQUEsSUFBQyxJQUFJO0FBQUEsSUFDVixrQkFBa0IsUUFBUTtBQUFBLEVBQzlCO0FBQUEsRUFFQSxTQUFTO0FBQUEsSUFDTCxPQUFPO0FBQUEsTUFDSCxLQUFLLGNBQWMsSUFBSTtBQUFBLFFBQUk7QUFBQSxRQUN2QjtBQUFBLE1BQWUsQ0FBQztBQUFBLElBQ3hCO0FBQUEsRUFDSjtBQUFBLEVBQ0EsUUFBUTtBQUFBLElBQ0osT0FBTztBQUFBLE1BQ0gsUUFBUTtBQUFBLFFBQ0osUUFBUTtBQUFBO0FBQUEsUUFDUixjQUFjO0FBQUEsUUFDZCxRQUFRO0FBQUE7QUFBQSxNQUNaO0FBQUEsSUFDSjtBQUFBLEVBQ0o7QUFFSixDQUFDOyIsCiAgIm5hbWVzIjogW10KfQo=
