import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { createApp } from "vue";
import VueWrapper from "./vue/VueWrapper.vue";
import vueRouter from "./vue/router/index.ts";

// vue app 생성
createApp(VueWrapper).use(vueRouter).mount("#remote");

// react app 생성
createRoot(document.getElementById("host")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
