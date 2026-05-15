import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/pages/Home.vue'
import When from '@/pages/When.vue'

const qx = {
  xs:[]
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      name:'Home',
      path:'/',
      component:Home,
    },
    {
      name:'When',
      path:'/when',
      component:When
    }
  ],
})


export default router
