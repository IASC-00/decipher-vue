<template>
  <div style="max-width: 400px;">
    <h2>// login</h2>
    <form class="card" style="margin-top:1rem;" @submit.prevent="handleLogin">
      <div class="field">
        <label>username</label>
        <input type="text" v-model="username" autocomplete="off" autofocus />
      </div>
      <div class="field">
        <label>password</label>
        <input type="password" v-model="password" />
      </div>
      <button class="btn" type="submit" :disabled="auth.loading">
        {{ auth.loading ? '...' : '[ authenticate ]' }}
      </button>
      <p class="error-msg" v-if="auth.error">{{ auth.error }}</p>
    </form>
    <p style="margin-top:1rem; color:var(--muted); font-size:0.85rem;">
      no account? <RouterLink to="/register">enlist</RouterLink>
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useRouter, useRoute } from 'vue-router'

const auth     = useAuthStore()
const router   = useRouter()
const route    = useRoute()
const username = ref('')
const password = ref('')

async function handleLogin() {
  try {
    await auth.login(username.value, password.value)
    router.push(route.query.next || '/play')
  } catch { /* error displayed from store */ }
}
</script>
