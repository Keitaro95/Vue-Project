import { createRouter, createWebHistory } from 'vue-router'
import TimerPage from '@/components/TimerPage.vue'
import HealthReport from '@/components/HealthReport.vue'

const routes = [
  { path: '/', redirect: '/timer'},
  { path: '/timer', component: TimerPage },
  { path: '/health', component: HealthReport }
]

export const router = createRouter({
  history: createWebHistory(),
  routes
})
