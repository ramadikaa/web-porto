import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

// One-page portfolio: keep legacy paths redirecting smoothly to their section anchors
const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: 'Muhamad Ramadika - Portfolio' }
  },
  {
    path: '/about',
    redirect: { path: '/', hash: '#about' }
  },
  {
    path: '/portfolio',
    redirect: { path: '/', hash: '#portfolio' }
  },
  {
    path: '/certificate',
    redirect: { path: '/', hash: '#certificate' }
  },
  {
    path: '/contact',
    redirect: { path: '/', hash: '#contact' }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
  scrollBehavior(to) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    return { top: 0 }
  }
})

export default router
