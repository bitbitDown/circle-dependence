import { createRouter,createWebHistory  } from 'vue-router'


// 关键代码，没有这行，整个项目都跑不通

// ↓关键

import { useGlobalStore } from '@/store/index'

// ↑关键


import Home from '@/components/HelloWorld.vue'

const ROUTER = createRouter({
  history:createWebHistory('localhost:8500'),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    }
  ]
})

export default ROUTER