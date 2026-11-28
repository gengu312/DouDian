import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import { findItem } from './menu'
import './icons'
import './style.css'
import './refinements.css'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: App },
    { path: '/page/:id', component: App },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

router.afterEach(to => {
  document.title = findItem(String(to.params.id || ''))?.name || '首页'
})

createApp(App).use(router).mount('#app')
