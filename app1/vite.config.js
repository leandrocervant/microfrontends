import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { federation, createModuleFederationConfig } from "@module-federation/vite";

export default defineConfig({
  server: {
    port: 5001,
    strictPort: true,
    cors: true,
  },
  preview: {
    port: 5001,
    strictPort: true,
  },
  plugins: [
    react(),
    federation(
      createModuleFederationConfig({
        name: "app1",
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
