import { createApp } from "vue";

import router from "./router";
import App from "./VueRemoteApp.vue";

// el이 host에서 전달해주는 dom element
const mount = (el: HTMLElement | "#app") => {
  const app = createApp(App);
  app.use(router);
  app.mount(el);
};

// 단독으로 할때?
mount("#app");

export { mount };
