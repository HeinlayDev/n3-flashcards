import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { nextTick } from 'vue'
import { cards } from '../src/data/cards'
import { useProgressStore } from '../src/stores/progress'

describe('progress store', () => {
  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
  })

  it('treats unseen cards as new', () => {
    const store = useProgressStore()
    expect(store.statusOf(cards[0].id)).toBe('new')
    expect(store.counts.new).toBe(cards.length)
  })

  it('counts known cards and the percentage', () => {
    const store = useProgressStore()
    store.setStatus(cards[0].id, 'known')
    store.setStatus(cards[1].id, 'learning')
    expect(store.counts).toEqual({ new: cards.length - 2, learning: 1, known: 1 })
    expect(store.knownPercent).toBe(Math.round((1 / cards.length) * 100))
  })

  it('saves to localStorage and loads it back', async () => {
    const store = useProgressStore()
    store.setStatus(cards[0].id, 'known')
    store.addQuizResult(8, 10)
    await nextTick()

    setActivePinia(createPinia()) // a "fresh page load"
    const reloaded = useProgressStore()
    expect(reloaded.statusOf(cards[0].id)).toBe('known')
    expect(reloaded.quizHistory[0]).toMatchObject({ correct: 8, total: 10 })
  })

  it('reset clears everything', () => {
    const store = useProgressStore()
    store.setStatus(cards[0].id, 'known')
    store.addQuizResult(5, 10)
    store.reset()
    expect(store.counts.known).toBe(0)
    expect(store.quizHistory).toEqual([])
  })
})
