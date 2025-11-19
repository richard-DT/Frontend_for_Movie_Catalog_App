import { defineStore } from 'pinia';
import axios from 'axios';
import jwt_decode from 'jwt-decode'; // make sure version 3.x

const API_BASE = 'https://backend-api-for-moviecatalog.onrender.com';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: localStorage.getItem('token') || ''
  }),
  getters: {
    isLoggedIn: (state) => !!state.token,
    isAdmin: (state) => state.user?.isAdmin || false
  },
  actions: {
    async login(email, password) {
      const res = await axios.post(`${API_BASE}/users/login`, { email, password });
      this.token = res.data.access;
      localStorage.setItem('token', this.token);
      this.decodeToken();
    },

    async register(email, password) {
      await axios.post(`${API_BASE}/users/register`, { email, password });
    },

    logout() {
      this.token = '';
      this.user = null;
      localStorage.removeItem('token');
    },

    decodeToken() {
      try {
        if (this.token) {
          this.user = jwt_decode(this.token);
        } else {
          this.user = null;
        }
      } catch (err) {
        console.error('Invalid token, logging out.');
        this.logout();
      }
    },

    // Call this on app start to load token from localStorage
    initialize() {
      if (this.token) this.decodeToken();
    }
  }
});
