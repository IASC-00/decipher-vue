import { defineStore } from 'pinia'
import { ref } from 'vue'
import { get, post } from '../api/client'

export const useGameStore = defineStore('game', () => {
  const puzzle        = ref(null)
  const lives         = ref(3)
  const score         = ref(0)
  const timeLeft      = ref(60)
  const sessionActive = ref(false)
  const loading       = ref(false)
  const lastResult    = ref(null)

  async function startSession() {
    loading.value = true
    try {
      const data = await get('/play')
      puzzle.value = data.puzzle
      lives.value  = data.lives ?? 3
      score.value  = data.score ?? 0
      timeLeft.value = data.time_limit ?? 60
      sessionActive.value = true
    } finally {
      loading.value = false
    }
  }

  async function fetchPuzzle() {
    loading.value = true
    try {
      const data = await get('/puzzle')
      puzzle.value = data.puzzle
      timeLeft.value = data.time_limit ?? 60
    } finally {
      loading.value = false
    }
  }

  async function submitAnswer(answer) {
    const data = await post('/submit', {
      puzzle_id: puzzle.value?.id,
      answer,
      time_taken: 60 - timeLeft.value,
    })
    lastResult.value = data
    if (data.lives !== undefined) lives.value = data.lives
    if (data.score  !== undefined) score.value = data.score
    return data
  }

  function reset() {
    puzzle.value = null
    lives.value = 3
    score.value = 0
    timeLeft.value = 60
    sessionActive.value = false
    lastResult.value = null
  }

  return { puzzle, lives, score, timeLeft, sessionActive, loading, lastResult,
           startSession, fetchPuzzle, submitAnswer, reset }
})
