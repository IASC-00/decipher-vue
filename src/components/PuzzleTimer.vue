<template>
  <div class="timer-wrap">
    <span class="hud-label">time</span>
    <span class="hud-val" :class="timerClass">{{ seconds }}</span>
    <div class="timer-bar-wrap">
      <div class="timer-bar" :class="timerClass" :style="{ width: pct + '%' }"></div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  seconds: { type: Number, required: true },
  total:   { type: Number, default: 60 },
})
const emit = defineEmits(['expired'])

const pct = computed(() => (props.seconds / props.total) * 100)
const timerClass = computed(() => {
  if (pct.value < 16) return 'danger'
  if (pct.value < 33) return 'warn'
  return ''
})
</script>
