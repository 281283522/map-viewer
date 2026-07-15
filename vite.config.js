import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // 配置 PWA 插件
  ],
  server: {
    port: 5177,
    host: "0.0.0.0",
    open: true,
    hmr: true,
    progress: true,
    headers: {
      // 跨域策略（加载高德地图时需注释掉）
      // "Cross-Origin-Embedder-Policy": "require-corp",
      // "Cross-Origin-Opener-Policy": "same-origin",
    },
  },
  css: {

  },
  resolve: {
    alias: {
      "@": "/src",
    },
  },
});
