<template>
  <div>
    <h2>// ranking</h2>
    <p class="loading" v-if="loading">loading...</p>
    <p class="error-msg" v-else-if="error">{{ error }}</p>
    <table v-else-if="rows.length">
      <thead>
        <tr><th>rank</th><th>player</th><th>score</th><th>puzzles</th></tr>
      </thead>
      <tbody>
        <tr v-for="(r, i) in rows" :key="i">
          <td style="color:var(--muted)">{{ i + 1 }}</td>
          <td>{{ r.username }}</td>
          <td style="color:var(--accent)">{{ r.score }}</td>
          <td>{{ r.puzzles_solved }}</td>
        </tr>
      </tbody>
    </table>
    <p v-else style="color:var(--muted)">no entries yet</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { get } from '../api/client'

const rows    = ref([])
const loading = ref(true)
const error   = ref(null)

onMounted(async () => {
  try {
    const data = await get('/leaderboard')
    rows.value = data.scores ?? data ?? []
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
})
</script>
