import { defineStore } from 'pinia';
import axios from 'axios';
import router from '@/router';

export const useAuthStore = defineStore('auth', {
    state: () => ({
        token: '' as string,
        user: null as null | { username: string; email: string },
    }),
    actions: {
        async login(credentials: { username: string; password: string }) {
            try {
                const response = await axios.post('/api/auth/login', credentials);
                this.token = response.data.token;
                this.user = response.data.user;
                // Set token for future requests
                axios.defaults.headers.common['Authorization'] = `Bearer ${this.token}`;
                router.push({ name: 'Home' });
            } catch (error) {
                console.error('Login failed', error);
                throw error;
            }
        },
        logout() {
            this.token = '';
            this.user = null;
            delete axios.defaults.headers.common['Authorization'];
            router.push({ name: 'Login' });
        },
    },
});
