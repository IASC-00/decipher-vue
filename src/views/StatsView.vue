<template>
  <div>
    <h2>// scores</h2>
    <p class="loading" v-if="loading">loading...</p>
    <p class="error-msg" v-else-if="error">{{ error }}</p>
    <table v-else-if="scores.length">
      <thead>
        <tr><th>#</th><th>score</th><th>puzzles</th><th>accuracy</th><th>date</th></tr>
      </thead>
      <tbody>
        <tr v-for="(s, i) in scores" :key="i">
          <td>{{ i + 1 }}</td>
          <td style="color:var(--accent)">{{ s.score }}</td>
          <td>{{ s.puzzles_solved }}</td>
          <td>{{ s.accuracy }}%</td>
          <td style="color:var(--muted)">{{ s.played_at }}</td>
        </tr>
      </tbody>
    </table>
    <p v-else style="color:var(--muted)">no scores yet — <RouterLink to="/play">play a round</RouterLink></p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { get } from '../api/client'

const scores  = ref([])
const loading = ref(true)
const error   = ref(null)

onMounted(async () => {
  try {
    const data = await get('/scores')
    scores.value = data.scores ?? data ?? []
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
})
</script>
