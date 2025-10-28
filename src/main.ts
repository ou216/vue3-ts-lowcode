import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import './style.css'
import App from './App.vue'
// import App from './AppTest.vue'
import registryComponent from './registryComponent'

const app = createApp(App)
app.use(createPinia())
app.use(ElementPlus)
app.use(registryComponent)
app.mount('#app')
app.component('div-line', );