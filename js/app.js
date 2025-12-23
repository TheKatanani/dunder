import { initRouter } from "./router.js";

initRouter({
  mountId: "app",
  routes: {
    "/": () => import("./pages/home.js"),
    "/about": () => import("./pages/about.js"),
    "/contact": () => import("./pages/contact.js"),
  },
});
