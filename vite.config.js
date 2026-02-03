import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // 配置 PWA 插件
    VitePWA({
      // 基础配置
      registerType: "autoUpdate", // 自动更新 Service Worker
      injectRegister: "auto", // 自动注入注册逻辑

      // 应用清单（manifest）配置，决定 PWA 安装后的图标、名称等
      manifest: {
        name: "My React PWA App", // 应用名称
        short_name: "ReactPWA", // 短名称（桌面/启动器显示）
        description: "基于 Vite + React 构建的 PWA 应用", // 应用描述
        start_url: "/", // 启动入口
        // display: "fullscreen", // 独立窗口显示（类似原生应用）
        display: "standalone", // 独立窗口显示（类似原生应用）
        orientation: "portrait", // 强制竖屏，可选landscape（横屏）
        background_color: "#ffffff", // 启动屏背景色
        theme_color: "#61dafb", // 主题色（状态栏/导航栏）
        icons: [
          // 配置不同尺寸的图标（需自行准备图标文件）
          {
            src: "icon-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "icon-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
          {
            src: "icon-144x144.png",
            sizes: "144x144",
            type: "image/png",
          },
        ],
      },

      // Service Worker 配置
      workbox: {
        globPatterns: ["**/*.{html,js,css,ico,png,svg}"], // 缓存的文件类型
        cleanupOutdatedCaches: true, // 清理过期缓存
        runtimeCaching: [
          // 运行时缓存（可选，比如接口请求）
          {
            urlPattern: ({ url }) => url.origin === "https://api.example.com",
            handler: "NetworkFirst", // 优先网络请求，失败则用缓存
            options: {
              cacheName: "api-cache",
              cacheableResponse: { statuses: [200] },
              expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 }, // 缓存10条，有效期1天
            },
          },
        ],
      },
    }),
  ],
  server: {
    port: 5173,
    host: "0.0.0.0",
    open: true,
  },
});
