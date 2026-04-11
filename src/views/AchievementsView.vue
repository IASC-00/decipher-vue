<template>
  <div>
    <h2>// trophies</h2>
    <p class="loading" v-if="loading">loading...</p>
    <p class="error-msg" v-else-if="error">{{ error }}</p>
    <div v-else class="ach-grid">
      <div v-for="a in achievements" :key="a.key" class="ach-card" :class="{ locked: !a.unlocked }">
        <span class="ach-icon">{{ a.icon }}</span>
        <div>
          <p class="ach-name">{{ a.name }}</p>
          <p class="ach-desc">{{ a.desc }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { get } from '../api/client'

const achievements = ref([])
const loading = ref(true)
const error   = ref(null)

onMounted(async () => {
  try {
    const data = await get('/achievements')
    achievements.value = data.achievements ?? data ?? []
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.ach-grid { display: flex; flex-direction: column; gap: 0.75rem; margin-top: 1rem; }
.ach-card { display: flex; gap: 1rem; align-items: flex-start; padding: 0.75rem; border: 1px solid var(--muted); }
.ach-card.locked { opacity: 0.35; }
.ach-icon { font-size: 1.4rem; min-width: 2rem; }
.ach-name { color: var(--accent); font-size: 0.9rem; }
.ach-desc { color: var(--muted); font-size: 0.8rem; margin-top: 0.2rem; }
</style>
