import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";
import react from "@vitejs/plugin-react";
import { federation, createModuleFederationConfig } from "@module-federation/vite";

export default defineConfig({
  base: "./",
  server: {
    port: 5002,
    strictPort: true,
    cors: true,
  },
  preview: {
    port: 5002,
    strictPort: true,
  },
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      manifest: false,
    }),
    federation(
      createModuleFederationConfig({
        name: "app2",
        filename: "remoteEntry.js",
        manifest: true,
        dts: false,
        exposes: {
          "./App": "./src/App.jsx",
        },
        shared: {
          react: {
            singleton: true,
          },
          "react-dom": {
            singleton: true,
          },
          "shared-context": {
            singleton: true,
          },
        },
      })
    ),
  ],
});
