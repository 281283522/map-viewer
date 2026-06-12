import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // 配置 PWA 插件
  ],
  server: {
    port: 5173,
    host: "0.0.0.0",
    open: true,
  },
  css: {
  
  },
  resolve: {
    alias: {
      "@": "/src",
    },
  },
});
