import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const routes = [
  { path: '/',              name: 'home',          component: () => import('../views/HomeView.vue') },
  { path: '/login',         name: 'login',         component: () => import('../views/LoginView.vue') },
  { path: '/register',      name: 'register',      component: () => import('../views/RegisterView.vue') },
  { path: '/play',          name: 'play',          component: () => import('../views/GameView.vue'),         meta: { requiresAuth: true } },
  { path: '/result',        name: 'result',        component: () => import('../views/ResultView.vue'),       meta: { requiresAuth: true } },
  { path: '/scores',        name: 'scores',        component: () => import('../views/ScoresView.vue'),       meta: { requiresAuth: true } },
  { path: '/leaderboard',   name: 'leaderboard',   component: () => import('../views/LeaderboardView.vue') },
  { path: '/achievements',  name: 'achievements',  component: () => import('../views/AchievementsView.vue'), meta: { requiresAuth: true } },
  { path: '/tutorial',      name: 'tutorial',      component: () => import('../views/TutorialView.vue'),    meta: { requiresAuth: true } },
  { path: '/:pathMatch(.*)*', name: 'not-found',  component: () => import('../views/NotFoundView.vue') },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return { name: 'login', query: { next: to.fullPath } }
  }
})

export default router
