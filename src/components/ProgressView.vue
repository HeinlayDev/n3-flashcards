<script setup lang="ts">
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { cards } from '../data/cards'
import { useProgressStore } from '../stores/progress'
import { useSettingsStore } from '../stores/settings'

const settings = useSettingsStore()
const { t, locale } = storeToRefs(settings)
const progress = useProgressStore()
const { counts, knownPercent, quizHistory } = storeToRefs(progress)

const confirming = ref(false)

function formatDate(iso: string) {
  return new Date(iso).toLocaleString(locale.value === 'ja' ? 'ja-JP' : 'en-GB', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

function confirmReset() {
  progress.reset()
  confirming.value = false
}
</script>

<template>
  <section class="progress">
    <div class="stats">
      <div class="stat" data-status="new">
        <span class="stat-number">{{ counts.new }}</span>
        <span>{{ t('statusNew') }}</span>
      </div>
      <div class="stat" data-status="learning">
        <span class="stat-number">{{ counts.learning }}</span>
        <span>{{ t('statusLearning') }}</span>
      </div>
      <div class="stat" data-status="known">
        <span class="stat-number">{{ counts.known }}</span>
        <span>{{ t('statusKnown') }}</span>
      </div>
    </div>

    <div
      class="bar"
      role="progressbar"
      :aria-valuenow="knownPercent"
      aria-valuemin="0"
      aria-valuemax="100"
    >
      <div class="bar-fill" :style="{ width: knownPercent + '%' }" />
    </div>
    <p class="counter">{{ counts.known }} / {{ cards.length }} {{ t('cardsCount') }} ({{ knownPercent }}%)</p>

    <h2>{{ t('recentQuizzes') }}</h2>
    <ul v-if="quizHistory.length" class="history">
      <li v-for="result in quizHistory.slice(0, 5)" :key="result.date">
        <span>{{ formatDate(result.date) }}</span>
        <strong>{{ result.correct }} / {{ result.total }}</strong>
      </li>
    </ul>
    <p v-else class="empty">{{ t('noQuizzes') }}</p>

    <div class="reset">
      <button v-if="!confirming" class="secondary" @click="confirming = true">{{ t('reset') }}</button>
      <template v-else>
        <span>{{ t('resetConfirm') }}</span>
        <button class="danger" @click="confirmReset">{{ t('yes') }}</button>
        <button class="secondary" @click="confirming = false">{{ t('cancel') }}</button>
      </template>
    </div>
  </section>
</template>
