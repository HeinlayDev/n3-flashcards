import { describe, expect, it } from 'vitest'
import { cards } from '../src/data/cards'
import { buildQuiz, shuffle } from '../src/utils/quiz'

describe('shuffle', () => {
  it('keeps every item and does not change the input', () => {
    const input = [1, 2, 3, 4, 5]
    const result = shuffle(input)
    expect([...result].sort()).toEqual(input)
    expect(input).toEqual([1, 2, 3, 4, 5])
  })
})

describe('buildQuiz', () => {
  it('makes the requested number of questions', () => {
    expect(buildQuiz(cards, 10)).toHaveLength(10)
  })

  it('gives four different options including the right meaning', () => {
    for (const q of buildQuiz(cards, 10)) {
      expect(q.options).toHaveLength(4)
      expect(new Set(q.options).size).toBe(4)
      expect(q.options).toContain(q.card.meaning)
    }
  })

  it('does not repeat a card in one quiz', () => {
    const ids = buildQuiz(cards, cards.length).map((q) => q.card.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('refuses a deck that is too small', () => {
    expect(() => buildQuiz(cards.slice(0, 3), 3)).toThrow()
  })
})

describe('card data', () => {
  it('has unique ids', () => {
    const ids = cards.map((c) => c.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
})
