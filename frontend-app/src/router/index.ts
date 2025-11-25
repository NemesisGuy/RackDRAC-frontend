import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';
import { useAuthStore } from '@/store/auth';

// Define route components (lazy-loaded)
const routes: Array<RouteRecordRaw> = [
    {
        path: '/',
        name: 'Home',
        component: () => import('../views/Home.vue'),
    },
    {
        path: '/login',
        name: 'Login',
        component: () => import('../views/Login.vue'),
    },
    // Add more routes here
];

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
});

// Global navigation guard to protect routes
router.beforeEach((to, from, next) => {
    const auth = useAuthStore();
    if (to.name !== 'Login' && !auth.token) {
        next({ name: 'Login' });
    } else {
        next();
    }
});

export default router;
