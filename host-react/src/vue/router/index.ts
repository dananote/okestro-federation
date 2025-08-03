import { createRouter, createWebHistory } from "vue-router";
import Home from "../Home.vue";

const vueRouter = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/vue-page",
      name: "VueRemoteApp",
      component: Home,
    },
  ],
});

export default vueRouter;
