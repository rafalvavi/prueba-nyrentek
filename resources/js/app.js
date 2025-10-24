import './bootstrap';
import { createApp } from 'vue';
import { createRouter, createWebHistory } from 'vue-router';
import { createPinia } from 'pinia';
import App from './components/App.vue';
import Login from './components/Login.vue';
import Register from './components/Register.vue';
import Dashboard from './components/Dashboard.vue';
import { useAuthStore } from './stores/auth.js';

// Define routes
const routes = [
    { path: '/', redirect: '/dashboard' },
    { path: '/login', component: Login, name: 'login' },
    { path: '/register', component: Register, name: 'register' },
    { path: '/dashboard', component: Dashboard, name: 'dashboard', meta: { requiresAuth: true } },
];

// Create router
const router = createRouter({
    history: createWebHistory(),
    routes,
});

// Create Pinia store
const pinia = createPinia();

// Create app
const app = createApp(App);
app.use(pinia);
app.use(router);

// Initialize auth store
const authStore = useAuthStore();
authStore.initAuth();

// Navigation guard for authentication
router.beforeEach(async (to, from, next) => {
    // Initialize auth if not already done
    if (!authStore.isAuthenticated && localStorage.getItem('user')) {
        authStore.initAuth();
    }

    if (to.meta.requiresAuth) {
        if (!authStore.isAuthenticated) {
            next('/login');
        } else {
            // Verify auth on protected routes
            const isValid = await authStore.verifyAuth();
            if (isValid) {
                next();
            } else {
                next('/login');
            }
        }
    } else if ((to.name === 'login' || to.name === 'register') && authStore.isAuthenticated) {
        // If user is already authenticated and tries to access login/register, redirect to dashboard
        next('/dashboard');
    } else {
        next();
    }
});

app.mount('#app');
