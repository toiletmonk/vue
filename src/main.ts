import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import {createPinia} from "pinia";
import router from './index.ts'
import 'vue-toast-notification/dist/theme-bootstrap.css'
import ToastPlugin from "vue-toast-notification";
import http from "./api/http.ts";
import {useAuthStore} from "./stores/useAuthStore.ts";
import piniaPluginPersistedstate from "pinia-plugin-persistedstate";

const app = createApp(App)
const pinia = createPinia()
app.use(router)
pinia.use(piniaPluginPersistedstate)
app.use(ToastPlugin)
app.use(pinia)


const auth = useAuthStore()

async function initAuth() {
    try {
        if (auth.token) {
            await http.get('/user')
        } else {
            auth.reset()
            localStorage.clear()
            await router.push('/login')
        }
    } catch {
        auth.reset()
        localStorage.clear()
        await router.push('/login')
    }
}

initAuth().finally(() => {
    app.mount('#app')
})