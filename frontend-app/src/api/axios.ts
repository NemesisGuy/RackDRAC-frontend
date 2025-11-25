import axios from 'axios';
import { useAuthStore } from '@/store/auth';

// Create an Axios instance with the backend base URL
const api = axios.create({
    baseURL: 'http://localhost:8080/api',
    timeout: 10000,
});

// Request interceptor to add JWT token
api.interceptors.request.use(
    (config) => {
        const auth = useAuthStore();
        if (auth.token) {
            config.headers.Authorization = `Bearer ${auth.token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export default api;
