<template>
  <div>
    <h1 class="hero-title">DECIPHER</h1>
    <p class="hero-sub">timed code-reading challenges. solve puzzles. level up.</p>
    <div style="margin-top: 2rem;">
      <RouterLink :to="auth.isAuthenticated ? '/play' : '/login'">
        <button class="btn">[ play ]</button>
      </RouterLink>
      &nbsp;&nbsp;
      <RouterLink to="/leaderboard">
        <button class="btn">[ ranking ]</button>
      </RouterLink>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from '../stores/auth'
const auth = useAuthStore()
</script>

<style scoped>
.hero-title { font-size: 3rem; color: var(--accent); letter-spacing: 0.2em; margin-bottom: 0.5rem; border: none; }
.hero-sub   { color: var(--muted); font-size: 0.9rem; }
</style>
