import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";
import vue from "@vitejs/plugin-vue";
import path from "path";

interface RemoteModule {
  name: string;
  entry: string;
  type: "var" | "module";
}

interface SharedModule {
  singleton: boolean;
  requiredVersion?: string;
}

// https://vite.dev/config/
export default defineConfig(() => {
  const remotes: Record<string, RemoteModule> = {
    remoteVue: {
      name: "remoteVue",
      entry: "http://localhost:3001/remoteEntry.js",
      type: "var",
    },
  };

  const shared: Record<string, SharedModule> = {
    react: {
      singleton: true,
    },
    vue: {
      singleton: true,
      requiredVersion: "3.4.27",
    },
    "vue-router": {
      singleton: true,
      requiredVersion: "4.3.3",
    },
    pinia: {
      singleton: true,
      requiredVersion: "2.1.7",
    },
  };

  return {
    server: {
      port: 3000,
      hmr: true,
      cors: true,
    },
    plugins: [
      react(),
      vue(),
      federation({
        name: "host",
        filename: "remoteEntry.js",
        remotes,
        shared,
      }),
    ],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
      extensions: [".ts", ".tsx", ".js", ".jsx", ".vue", ".json"],
    },
  };
});
