<template>
  <nav class="nav">
    <RouterLink to="/" class="nav-brand">~/decipher</RouterLink>
    <div class="nav-links">
      <RouterLink to="/leaderboard">ranking</RouterLink>
      <RouterLink to="/tutorial" v-if="auth.isAuthenticated">tutorial</RouterLink>
      <RouterLink to="/play" v-if="auth.isAuthenticated">play</RouterLink>
      <RouterLink to="/scores" v-if="auth.isAuthenticated">scores</RouterLink>
      <RouterLink to="/achievements" v-if="auth.isAuthenticated">trophies</RouterLink>
    </div>
    <div class="nav-user" v-if="auth.isAuthenticated">
      <span>&#x25CF; {{ auth.user?.username }}</span>
      <button class="nav-btn" @click="handleLogout">logout</button>
    </div>
    <div class="nav-user" v-else>
      <RouterLink to="/login">login</RouterLink>
      &nbsp;/&nbsp;
      <RouterLink to="/register">enlist</RouterLink>
    </div>
  </nav>
</template>

<script setup>
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

const auth   = useAuthStore()
const router = useRouter()

async function handleLogout() {
  await auth.logout()
  router.push('/')
}
</script>
