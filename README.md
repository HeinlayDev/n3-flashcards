# N3 Flashcards

A small flashcard app for JLPT N3 vocabulary, built with **Vue 3**, **Pinia** and **TypeScript** (Vite).
The interface switches between **日本語** and **English**.

## Features

- **Study:** flip cards (click or Space key) showing word → reading, meaning and an example sentence.
  Filter by category, hide cards you already know, mark cards as "still learning" or "I know it".
- **Quiz:** 10 random questions, pick the right meaning out of four. A wrong answer puts the card back into "learning".
- **Progress:** how many cards are new / learning / known, and your last quiz scores.
- Progress and the chosen language are saved in `localStorage`, so they survive a page reload.
- Light and dark mode follow the system setting. Works on phones.

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm test         # run the unit tests (Vitest)
npm run build    # type-check and build to dist/
```

Node 18 or newer is needed.

## Project structure

```
src/
  data/cards.ts           the word list (add your own cards here)
  i18n/messages.ts        all UI text in Japanese and English
  stores/settings.ts      Pinia store: UI language and the t() helper
  stores/progress.ts      Pinia store: card status, quiz history, saved to localStorage
  utils/quiz.ts           shuffle() and buildQuiz(): pure functions, easy to test
  utils/storage.ts        safe localStorage read/write
  components/
    FlashCard.vue         one card with a CSS 3D flip
    StudyView.vue         study screen: filters, navigation, keyboard shortcuts
    QuizView.vue          quiz screen: intro → questions → score
    ProgressView.vue      stats, progress bar, quiz history, reset
    LanguageSwitch.vue    日本語 / EN toggle
  App.vue                 header and tabs
tests/                    Vitest + Vue Test Utils
```

## Design notes

- **Composition API stores.** Both Pinia stores use the setup style (`ref`, `computed`, `watch`), the same way components are written.
- **No i18n library.** The app has one small `messages` object and a typed `t()` function. `MessageKey` is
  generated from the Japanese messages, so a missing or misspelled key is a type error.
- **Pure quiz logic.** `buildQuiz` takes the random function as a parameter, so it can be tested without randomness.
- **Persistence.** A `watch` in the progress store saves state whenever it changes; `storage.ts` catches errors
  so the app still works when storage is blocked.

## Ideas for next steps

- Spaced repetition (show "learning" cards more often, e.g. a simple Leitner box system).
- Reverse quiz: show the meaning, pick the word.
- Load a bigger word list from a JSON file, or let the user add their own cards.
- Audio with the browser's `speechSynthesis` API (`ja-JP` voice).
- Vue Router for real URLs per tab; deploy to Vercel or GitHub Pages.

## License

MIT
