import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { post, get } from '../api/client'

export const useAuthStore = defineStore('auth', () => {
  const user    = ref(null)
  const loading = ref(false)
  const error   = ref(null)

  const isAuthenticated = computed(() => user.value !== null)

  async function fetchMe() {
    try {
      const data = await get('/api/auth/me')
      user.value = data
    } catch {
      user.value = null
    }
  }

  async function login(username, password) {
    loading.value = true
    error.value = null
    try {
      const data = await post('/login', { username, password })
      user.value = data.user ?? { username }
    } catch (e) {
      error.value = e.message
      throw e
    } finally {
      loading.value = false
    }
  }

  async function logout() {
    await get('/logout').catch(() => {})
    user.value = null
  }

  async function register(username, password) {
    loading.value = true
    error.value = null
    try {
      await post('/register', { username, password })
    } catch (e) {
      error.value = e.message
      throw e
    } finally {
      loading.value = false
    }
  }

  return { user, loading, error, isAuthenticated, fetchMe, login, logout, register }
})
