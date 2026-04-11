<template>
  <NavBar />
  <main class="main">
    <RouterView />
  </main>
</template>

<script setup>
import { onMounted } from 'vue'
import { useAuthStore } from './stores/auth'
import NavBar from './components/NavBar.vue'

const auth = useAuthStore()
onMounted(() => auth.fetchMe())
</script>
