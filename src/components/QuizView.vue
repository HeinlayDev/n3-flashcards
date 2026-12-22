<script setup lang="ts">
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { cards } from '../data/cards'
import { useProgressStore } from '../stores/progress'
import { useSettingsStore } from '../stores/settings'
import type { QuizQuestion } from '../types'
import { buildQuiz } from '../utils/quiz'

const QUESTION_COUNT = 10

const { t } = storeToRefs(useSettingsStore())
const progress = useProgressStore()

type Phase = 'intro' | 'playing' | 'done'
const phase = ref<Phase>('intro')
const questions = ref<QuizQuestion[]>([])
const index = ref(0)
const chosen = ref<string | null>(null)
const score = ref(0)

const question = computed(() => questions.value[index.value])
const isLast = computed(() => index.value === questions.value.length - 1)

function start() {
  questions.value = buildQuiz(cards, QUESTION_COUNT)
  index.value = 0
  score.value = 0
  chosen.value = null
  phase.value = 'playing'
}

function choose(option: string) {
  if (chosen.value !== null) return // one answer per question
  chosen.value = option
  if (option === question.value.card.meaning) {
    score.value++
  } else {
    // A wrong answer puts the card back into "learning".
    progress.setStatus(question.value.card.id, 'learning')
  }
}

function next() {
  if (isLast.value) {
    progress.addQuizResult(score.value, questions.value.length)
    phase.value = 'done'
    return
  }
  index.value++
  chosen.value = null
}

function optionClass(option: string) {
  if (chosen.value === null) return ''
  if (option === question.value.card.meaning) return 'right'
  if (option === chosen.value) return 'wrong'
  return 'dim'
}
</script>

<template>
  <section class="quiz">
    <div v-if="phase === 'intro'" class="panel">
      <p>{{ t('quizIntro') }}</p>
      <button class="primary" @click="start">{{ t('startQuiz') }}</button>
    </div>

    <div v-else-if="phase === 'playing' && question" class="panel">
      <p class="counter">{{ t('questionOf') }} {{ index + 1 }} / {{ questions.length }}</p>
      <p class="quiz-word">{{ question.card.word }}</p>
      <p v-if="chosen !== null" class="quiz-reading">{{ question.card.reading }}</p>

      <div class="options">
        <button
          v-for="option in question.options"
          :key="option"
          :class="optionClass(option)"
          :disabled="chosen !== null"
          @click="choose(option)"
        >
          {{ option }}
        </button>
      </div>

      <template v-if="chosen !== null">
        <p class="feedback" :class="chosen === question.card.meaning ? 'right' : 'wrong'">
          {{ chosen === question.card.meaning ? t('correct') : t('wrong') }}
        </p>
        <button class="primary" @click="next">{{ isLast ? t('finish') : t('nextQuestion') }}</button>
      </template>
    </div>

    <div v-else class="panel">
      <p>{{ t('yourScore') }}</p>
      <p class="score">{{ score }} / {{ questions.length }}</p>
      <button class="primary" @click="start">{{ t('tryAgain') }}</button>
    </div>
  </section>
</template>
