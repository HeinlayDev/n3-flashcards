import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import { cards } from '../data/cards'
import type { CardStatus, QuizResult } from '../types'
import { loadJSON, saveJSON } from '../utils/storage'

const STORAGE_KEY = 'n3-flashcards:progress:v1'

interface SavedProgress {
  statuses: Record<string, CardStatus>
  quizHistory: QuizResult[]
}

/** What the learner knows, and their quiz history. Saved to localStorage. */
export const useProgressStore = defineStore('progress', () => {
  const saved = loadJSON<SavedProgress>(STORAGE_KEY, { statuses: {}, quizHistory: [] })

  const statuses = ref<Record<string, CardStatus>>(saved.statuses)
  const quizHistory = ref<QuizResult[]>(saved.quizHistory)

  function statusOf(cardId: string): CardStatus {
    return statuses.value[cardId] ?? 'new'
  }

  function setStatus(cardId: string, status: CardStatus) {
    statuses.value[cardId] = status
  }

  function addQuizResult(correct: number, total: number) {
    quizHistory.value.unshift({ date: new Date().toISOString(), correct, total })
    // Keep the list short.
    quizHistory.value = quizHistory.value.slice(0, 20)
  }

  function reset() {
    statuses.value = {}
    quizHistory.value = []
  }

  /** How many cards are in each status. */
  const counts = computed(() => {
    const result: Record<CardStatus, number> = { new: 0, learning: 0, known: 0 }
    for (const card of cards) result[statusOf(card.id)]++
    return result
  })

  const knownPercent = computed(() => Math.round((counts.value.known / cards.length) * 100))

  watch(
    [statuses, quizHistory],
    () => saveJSON(STORAGE_KEY, { statuses: statuses.value, quizHistory: quizHistory.value }),
    { deep: true },
  )

  return { statuses, quizHistory, statusOf, setStatus, addQuizResult, reset, counts, knownPercent }
})
