import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: [
        "icon-144x144.png",
        "icon-192x192.png",
        "icon-512x512.png",
      ],
      manifest: {
        name: "地图定位服务",
        short_name: "定位",
        description: "基于高德地图的网页定位服务",
        start_url: "/map-viewer/",
        display: "standalone",
        orientation: "portrait",
        background_color: "#0f0f23",
        theme_color: "#0f0f23",
        icons: [
          {
            src: "icon-144x144.png",
            sizes: "144x144",
            type: "image/png",
          },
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
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,png,svg,ico,json}"],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/webapi\.amap\.com\/.*/i,
            handler: "NetworkFirst",
            options: {
              cacheName: "amap-api",
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 60 * 60 * 24,
              },
            },
          },
        ],
      },
    }),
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
  css: {},
  resolve: {
    alias: {
      "@": "/src",
    },
  },
});
