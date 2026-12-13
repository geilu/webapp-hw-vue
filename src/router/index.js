import { createRouter, createWebHashHistory } from "vue-router";
import HomeView from "../views/MainView.vue";

const routes = [
  {
    path: "/",
    name: "home",
    component: HomeView,
    meta: { requiresAuth: true },
  },
  {
    path: "/signup",
    name: "signup",
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () =>
      import(/* webpackChunkName: "about" */ "../views/SignupView.vue"),
  },
  {
    path: "/contacts",
    name: "contacts",
    component: () =>
      import(/* webpackChunkName: "about" */ "../views/ContactUsView.vue"),
  },
  {
    path: "/login",
    name: "login",
    component: () => import("../views/LoginView.vue"),
  },
  {
    path: "/post/:id",
    name: "post-info",
    component: () => import("../views/PostInfoView.vue"),
    meta: { requiresAuth: true },
  },
  {
    path: "/post/new",
    name: "post-new",
    component: () => import("../views/AddPostView.vue"),
    meta: { requiresAuth: true },
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

router.beforeEach((to) => {
  const loggedIn = !!localStorage.getItem("token");

  if (to.meta.requiresAuth && !loggedIn) {
    return { path: "/login", query: { redirect: to.fullPath } };
  }

  // keep logged-in users away from login/signup
  if ((to.path === "/login" || to.path === "/signup") && loggedIn) {
    return "/";
  }
});

export default router;
