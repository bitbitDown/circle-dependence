import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ROUTER from './router'
import App from './App.vue'
import i18n from './lang/i18n.js'   //语言

const app = createApp(App)
const pinia = createPinia()

app.use(i18n)
app.use(pinia)
app.use(ROUTER)

app.mount('#app')
