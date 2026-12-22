/** One vocabulary card. */
export interface Card {
  id: string
  /** The word as usually written (kanji + kana). */
  word: string
  /** Reading in hiragana. */
  reading: string
  /** Short English meaning. */
  meaning: string
  /** A short example sentence in Japanese. */
  example: string
  /** English translation of the example. */
  exampleMeaning: string
  /** Simple grouping so the user can filter the deck. */
  category: Category
}

export type Category = 'daily' | 'work' | 'feelings' | 'time'

/** How well the learner knows a card. */
export type CardStatus = 'new' | 'learning' | 'known'

export type Locale = 'ja' | 'en'

export interface QuizQuestion {
  card: Card
  /** Four meanings to choose from; one of them is card.meaning. */
  options: string[]
}

export interface QuizResult {
  date: string
  correct: number
  total: number
}
