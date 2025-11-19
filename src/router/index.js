import { createRouter, createWebHistory } from 'vue-router';
import Home from '../pages/Home.vue';
import MovieDetails from '../pages/MovieDetails.vue';
import Login from '../pages/Login.vue';
import Register from '../pages/Register.vue';
import AdminDashboard from '../pages/AdminDashboard.vue';
import { useAuthStore } from '../stores/auth';

const routes = [
  { path: '/', redirect: '/movies' },
  { path: '/movies', component: Home },
  { path: '/movies/:id', component: MovieDetails, meta: { requiresAuth: true } },
  { path: '/login', component: Login },
  { path: '/register', component: Register },
  { path: '/admin/movies', component: AdminDashboard, meta: { requiresAuth: true, requiresAdmin: true } }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

// Global route guard
router.beforeEach(async (to, from, next) => {
  const auth = useAuthStore();

  // Ensure token is decoded before proceeding
  if (!auth.user && auth.token) {
    auth.initialize(); // decode token from localStorage
  }

  // Debug logging
  console.log('Auth user:', auth.user);
  console.log('Auth token:', auth.token);

  // Check for auth-required routes
  if (to.meta.requiresAuth && !auth.token) {
    return next('/login');
  }

  // Check for admin-required routes
  if (to.meta.requiresAdmin && !auth.user?.isAdmin) {
    return next('/movies');
  }

  next();
});

export default router;
