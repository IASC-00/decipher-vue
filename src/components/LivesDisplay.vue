<template>
  <div class="lives">
    <span v-for="i in max" :key="i" class="life" :class="{ dead: i > lives }">
      {{ i <= lives ? '♥' : '♡' }}
    </span>
  </div>
</template>

<script setup>
defineProps({
  lives: { type: Number, required: true },
  max:   { type: Number, default: 3 },
})
</script>
