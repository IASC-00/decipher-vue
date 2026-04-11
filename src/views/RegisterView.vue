<template>
  <div style="max-width: 400px;">
    <h2>// enlist</h2>
    <form class="card" style="margin-top:1rem;" @submit.prevent="handleRegister">
      <div class="field">
        <label>username</label>
        <input type="text" v-model="username" autocomplete="off" autofocus />
      </div>
      <div class="field">
        <label>password</label>
        <input type="password" v-model="password" />
      </div>
      <button class="btn" type="submit" :disabled="auth.loading">
        {{ auth.loading ? '...' : '[ enlist ]' }}
      </button>
      <p class="error-msg" v-if="auth.error">{{ auth.error }}</p>
    </form>
    <p style="margin-top:1rem; color:var(--muted); font-size:0.85rem;">
      already enlisted? <RouterLink to="/login">login</RouterLink>
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

const auth     = useAuthStore()
const router   = useRouter()
const username = ref('')
const password = ref('')

async function handleRegister() {
  try {
    await auth.register(username.value, password.value)
    await auth.login(username.value, password.value)
    router.push('/tutorial')
  } catch { /* error displayed from store */ }
}
</script>
