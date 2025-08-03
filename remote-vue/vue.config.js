const path = require("path");
const { defineConfig } = require("@vue/cli-service");
const webpack = require("webpack");
const {
  ModuleFederationPlugin,
} = require("@module-federation/enhanced/webpack");

module.exports = defineConfig({
  transpileDependencies: true,
  // 진입점 설정
  pages: {
    index: {
      entry: "./src/main.ts",
    },
  },

  devServer: {
    port: 3001,
    hot: true,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "*",
      "Access-Control-Allow-Headers": "*",
    },
  },
  configureWebpack: {
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"),
      },
      extensions: [".ts", ".tsx", ".js", ".jsx", ".vue", ".json"],
    },
    experiments: {
      topLevelAwait: true,
    },
    plugins: [
      new ModuleFederationPlugin({
        name: "remoteVue",
        filename: "remoteEntry.js",
        exposes: {
          "./VueRemoteApp": "./src/VueRemoteApp.vue",
          "./App": "./src/bootstrap.ts",
        },
        shared: {
          vue: {
            singleton: true,
            requiredVersion: false,
          },
          "vue-router": {
            singleton: true,
            requiredVersion: false,
          },
        },
      }),
    ],
  },
});
