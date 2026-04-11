<template>
  <div>
    <h2>// tutorial</h2>
    <p class="loading" v-if="loading">loading...</p>
    <p class="error-msg" v-else-if="error">{{ error }}</p>
    <div v-else class="card" style="margin-top:1rem; line-height:1.7;">
      <div v-html="content"></div>
      <button class="btn" style="margin-top:1.5rem;" @click="complete" :disabled="done">
        {{ done ? '[ complete ✓ ]' : '[ mark complete ]' }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { get, post } from '../api/client'
import { useRouter } from 'vue-router'

const content = ref('')
const loading = ref(true)
const error   = ref(null)
const done    = ref(false)
const router  = useRouter()

onMounted(async () => {
  try {
    const data = await get('/tutorial')
    content.value = data.content ?? ''
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
})

async function complete() {
  await post('/tutorial/complete', {}).catch(() => {})
  done.value = true
  setTimeout(() => router.push('/play'), 800)
}
</script>
