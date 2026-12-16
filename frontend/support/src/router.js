import { createWebHistory, createRouter } from 'vue-router'
import HomePage from './views/HomePage.vue'


const routes = [
    { path: '/', component: HomePage, meta: { requiresAuth: true } },
    { path: '/login', component: () => import('./views/LoginPage.vue')},
    { path: '/books', component: () => import('./views/BookPage.vue'), meta: { requiresAuth: true }},
    { path: '/tickets', component: () => import('./views/TicketsPage.vue'), meta: { requiresAuth: true }},
    { path: '/create-ticket', component: () => import('./views/CreateTicket.vue'), meta: { requiresAuth: true }},
    { path: '/admin', component: () => import('./views/AdminPage.vue'), meta: { requiresAuth: true, requiresStaff: true }},
    { path: '/admin/reply/:id', component: () => import('./views/AdminReply.vue'), meta: { requiresAuth: true, requiresStaff: true } },]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('Authentication-Token')
  if (to.meta.requiresAuth && !token) {
    next('/login')
    return
  }

  const isStaff = localStorage.getItem('Is-Staff') === 'true'
  if (to.meta.requiresStaff && !isStaff) {
    next('/')
    return
  }

  next()
});

export default router