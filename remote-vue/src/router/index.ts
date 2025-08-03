import VueRemoteApp from "@/VueRemoteApp.vue";
import { createRouter, createWebHistory } from "vue-router";
const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      name: "home",
      component: VueRemoteApp,
    },
  ],
});

export default router;
