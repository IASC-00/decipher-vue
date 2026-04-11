<template>
  <div>
    <h2>// result</h2>
    <div class="card" v-if="game.lastResult" style="margin-top:1rem;">
      <p class="fb-result" :class="game.lastResult.correct ? 'correct' : 'wrong'">
        {{ game.lastResult.correct ? '✓ correct' : '✗ wrong' }}
      </p>
      <p v-if="game.lastResult.correct" style="color:var(--accent); margin:0.5rem 0;">
        +{{ game.lastResult.points_earned }} pts
      </p>
      <p style="color:var(--muted); font-size:0.85rem;">{{ game.lastResult.explanation }}</p>
    </div>
    <div style="margin-top:1.5rem;">
      <RouterLink to="/play"><button class="btn">next puzzle →</button></RouterLink>
    </div>
  </div>
</template>

<script setup>
import { useGameStore } from '../stores/game'
const game = useGameStore()
</script>
