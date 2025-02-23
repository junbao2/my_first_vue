import { createRouter, createWebHistory } from "vue-router";
import Login from "../views/Login.vue";
import Register from "../views/Register.vue";
import Dashboard from "../views/Dashboard.vue";
import Portfolio from "../views/Portfolio.vue";
import StockMarket from "../views/StockMarket.vue";

const routes = [
  { path: "/", redirect: "/register" },
  { path: "/login", component: Login },
  { path: "/register", component: Register },
  { path: "/dashboard", component: Dashboard },
  { path: "/portfolio", component: Portfolio },
  { path: "/stocks", component: StockMarket },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
