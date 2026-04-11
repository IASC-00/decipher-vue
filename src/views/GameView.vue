<template>
  <div>
    <div v-if="game.loading" class="loading">loading puzzle...</div>

    <template v-else-if="game.puzzle">
      <!-- HUD -->
      <div class="hud">
        <LivesDisplay :lives="game.lives" />
        <div>
          <span class="hud-label">score</span>
          <span class="hud-val">{{ game.score }}</span>
        </div>
        <PuzzleTimer :seconds="game.timeLeft" :total="60" @expired="handleTimeout" />
      </div>

      <!-- Timer bar -->
      <div class="timer-bar-wrap">
        <div class="timer-bar" :class="timerBarClass" :style="{ width: timerPct + '%' }"></div>
      </div>

      <!-- Puzzle meta -->
      <div class="puzzle-meta">
        <span class="pill">{{ game.puzzle.language }}</span>
        <span class="pill">{{ game.puzzle.type }}</span>
      </div>
      <h3 style="margin: 0.75rem 0;">{{ game.puzzle.title }}</h3>

      <!-- Code -->
      <CodeBlock :code="game.puzzle.snippet" :language="game.puzzle.language" />

      <!-- Answer -->
      <div class="answer-area" v-if="!feedback">
        <span class="answer-prefix">→ </span>
        <input
          class="answer-input"
          ref="answerInput"
          v-model="answer"
          autocomplete="off"
          autocorrect="off"
          spellcheck="false"
          @keydown.enter="submit"
        />
        <button class="btn" @click="submit" :disabled="submitting">enter</button>
      </div>

      <!-- Feedback -->
      <div v-if="feedback" class="feedback" :class="feedback.correct ? 'correct' : 'wrong'">
        <p class="fb-result" :class="feedback.correct ? 'correct' : 'wrong'">
          {{ feedback.correct ? '✓ correct' : '✗ wrong' }}
          <span v-if="feedback.correct"> &nbsp;+{{ feedback.points_earned }} pts</span>
        </p>
        <p v-if="!feedback.correct" style="color:var(--muted); font-size:0.85rem;">
          answer: {{ feedback.correct_answer }}
        </p>
        <p style="color:var(--muted); font-size:0.85rem; margin-top:0.5rem;">{{ feedback.explanation }}</p>
        <div style="margin-top:1rem;" v-if="!feedback.game_over">
          <button class="btn" @click="nextPuzzle">next puzzle →</button>
        </div>
        <div style="margin-top:1rem;" v-else>
          <p style="color:var(--danger);">— game over —</p>
          <p style="color:var(--muted); font-size:0.85rem; margin: 0.5rem 0;">
            final score: {{ feedback.final_score }} &nbsp;|&nbsp; accuracy: {{ feedback.final_accuracy }}%
          </p>
          <button class="btn" @click="restart" style="margin-right:0.5rem;">play again</button>
          <RouterLink to="/scores"><button class="btn">scoreboard</button></RouterLink>
        </div>
      </div>
    </template>

    <div v-else class="loading">no puzzle loaded</div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'
import { useGameStore } from '../stores/game'
import LivesDisplay from '../components/LivesDisplay.vue'
import PuzzleTimer  from '../components/PuzzleTimer.vue'
import CodeBlock    from '../components/CodeBlock.vue'

const game       = useGameStore()
const answer     = ref('')
const submitting = ref(false)
const feedback   = ref(null)
const answerInput = ref(null)
let timerInterval = null

const timerPct = computed(() => (game.timeLeft / 60) * 100)
const timerBarClass = computed(() => {
  if (timerPct.value < 16) return 'danger'
  if (timerPct.value < 33) return 'warn'
  return ''
})

onMounted(async () => {
  await game.startSession()
  startTimer()
  await nextTick()
  answerInput.value?.focus()
})

onUnmounted(() => clearInterval(timerInterval))

function startTimer() {
  clearInterval(timerInterval)
  timerInterval = setInterval(() => {
    if (game.timeLeft > 0) {
      game.timeLeft--
    } else {
      clearInterval(timerInterval)
      handleTimeout()
    }
  }, 1000)
}

async function submit() {
  if (submitting.value || feedback.value) return
  submitting.value = true
  clearInterval(timerInterval)
  try {
    const result = await game.submitAnswer(answer.value.trim())
    feedback.value = result
  } finally {
    submitting.value = false
  }
}

function handleTimeout() {
  if (!feedback.value) submit()
}

async function nextPuzzle() {
  feedback.value = null
  answer.value = ''
  await game.fetchPuzzle()
  startTimer()
  await nextTick()
  answerInput.value?.focus()
}

function restart() {
  feedback.value = null
  answer.value = ''
  game.reset()
  game.startSession().then(() => startTimer())
}
</script>

<style scoped>
.puzzle-meta { display: flex; gap: 0.5rem; margin-bottom: 0.5rem; }
.pill { color: var(--muted); font-size: 0.75rem; border: 1px solid var(--muted); padding: 0.1rem 0.4rem; }
</style>
