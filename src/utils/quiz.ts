import type { Card, QuizQuestion } from '../types'

/** Fisher–Yates shuffle. Returns a new array; `rng` can be swapped in tests. */
export function shuffle<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

/**
 * Builds `count` questions. Each question shows one card and four meanings:
 * the right one plus three taken from other cards.
 */
export function buildQuiz(
  deck: readonly Card[],
  count: number,
  rng: () => number = Math.random,
): QuizQuestion[] {
  if (deck.length < 4) {
    throw new Error('A quiz needs at least 4 cards.')
  }
  const picked = shuffle(deck, rng).slice(0, Math.min(count, deck.length))

  return picked.map((card) => {
    const wrong = shuffle(
      deck.filter((c) => c.id !== card.id).map((c) => c.meaning),
      rng,
    ).slice(0, 3)
    return { card, options: shuffle([card.meaning, ...wrong], rng) }
  })
}
