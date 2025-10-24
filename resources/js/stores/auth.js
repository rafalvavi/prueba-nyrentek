import { defineStore } from 'pinia'
import axios from 'axios'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    isAuthenticated: false,
    loading: false,
  }),

  getters: {
    isLoggedIn: (state) => !!state.user,
    currentUser: (state) => state.user,
  },

  actions: {
    // Initialize auth state from localStorage
    initAuth() {
      const storedUser = localStorage.getItem('user')
      if (storedUser) {
        this.user = JSON.parse(storedUser)
        this.isAuthenticated = true
      }
    },

    // Login action (using Fortify)
    async login(credentials) {
      this.loading = true
      try {
        const response = await axios.post(`${window.APP_URL}/login`, credentials)
        this.user = response.data.user
        this.isAuthenticated = true
        localStorage.setItem('user', JSON.stringify(this.user))
        return { success: true, user: this.user }
      } catch (error) {
        this.clearAuth()
        throw error
      } finally {
        this.loading = false
      }
    },

    // Register action (using Fortify)
    async register(userData) {
      this.loading = true
      try {
        const response = await axios.post(`${window.APP_URL}/register`, userData)
        this.user = response.data.user
        this.isAuthenticated = true
        localStorage.setItem('user', JSON.stringify(this.user))
        return { success: true, user: this.user }
      } catch (error) {
        this.clearAuth()
        throw error
      } finally {
        this.loading = false
      }
    },

    // Logout action (using Fortify)
    async logout() {
      try {
        await axios.post(`${window.APP_URL}/logout`)
      } catch (error) {
        console.error('Logout error:', error)
      } finally {
        this.clearAuth()
      }
    },

    // Verify authentication
    async verifyAuth() {
      if (!this.user) return false
      
      try {
        const response = await axios.get('/user')
        this.user = response.data.user
        this.isAuthenticated = true
        localStorage.setItem('user', JSON.stringify(this.user))
        return true
      } catch (error) {
        this.clearAuth()
        return false
      }
    },

    // Clear authentication
    clearAuth() {
      this.user = null
      this.isAuthenticated = false
      localStorage.removeItem('user')
    },
  },
})
