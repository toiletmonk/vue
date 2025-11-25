import axios from "axios";
import { useAuthStore } from "../stores/useAuthStore.ts";
import router from "../index.ts";

const http = axios.create({
    baseURL: import.meta.env.VITE_API_URL ||'http://localhost:8000/api',
    headers: { 'Content-Type': 'application/json' },
    withCredentials: true
});

http.interceptors.request.use(config => {
    const auth = useAuthStore();
    if (auth.token) {
        config.headers.Authorization = `Bearer ${auth.token}`;
    }
    return config;
});

// Auto-logout on 401
http.interceptors.response.use(
    response => response,
    error => {
        const auth = useAuthStore();
        if (error.response?.status === 401 && auth.token) {
            if (auth) auth.reset();
            router.push('/login');
        }
        return Promise.reject(error);
    }
);

export default http;
