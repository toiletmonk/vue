import { createRouter, createWebHistory } from "vue-router";
import {useAuthStore} from "./stores/useAuthStore.ts";
import authRoutes from "./routes/authRoutes.ts";
import crudRoutes from "./routes/crudRoutes.ts";
import paymentRoutes from "./routes/paymentRoutes.ts";
import type { RouteLocationNormalized } from 'vue-router'
import Home from "./components/Home.vue";
import About from "./components/About.vue";

const routes = [
    {path: "/", component: Home, name: "Home", meta: {guest: true}},
    {path: "/about", component: About, name: "About", meta: {guest: true}},
    ...authRoutes,
    ...crudRoutes,
    ...paymentRoutes,
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

router.beforeEach((to: RouteLocationNormalized, _from: RouteLocationNormalized) => {
    const auth = useAuthStore()
    if (to.meta.requiresAuth && !auth.isAuthenticated) {
        return { name: 'Login' }
    }
    if (to.meta.guest && auth.isAuthenticated) {
        return { name: 'Dashboard' }
    }
    return true
})
export default router