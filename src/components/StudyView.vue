<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { cards } from '../data/cards'
import { useProgressStore } from '../stores/progress'
import { useSettingsStore } from '../stores/settings'
import type { CardStatus, Category } from '../types'
import FlashCard from './FlashCard.vue'

const { t } = storeToRefs(useSettingsStore())
const progress = useProgressStore()

const categories: Array<Category | 'all'> = ['all', 'daily', 'work', 'feelings', 'time']
const category = ref<Category | 'all'>('all')
const hideKnown = ref(false)
const index = ref(0)
const flipped = ref(false)

/** The cards that match the current filters. */
const deck = computed(() =>
  cards.filter(
    (card) =>
      (category.value === 'all' || card.category === category.value) &&
      !(hideKnown.value && progress.statusOf(card.id) === 'known'),
  ),
)

const current = computed(() => deck.value[index.value])

// When the filters change, start again from the first card.
watch([category, hideKnown], () => {
  index.value = 0
  flipped.value = false
})

// If the deck gets shorter (a card was hidden), keep the index in range.
watch(
  () => deck.value.length,
  (length) => {
    if (index.value >= length) index.value = Math.max(0, length - 1)
  },
)

function go(step: number) {
  if (deck.value.length === 0) return
  index.value = (index.value + step + deck.value.length) % deck.value.length
  flipped.value = false
}

function mark(status: CardStatus) {
  if (!current.value) return
  progress.setStatus(current.value.id, status)
  // With "hide known" on, the marked card leaves the deck and the next one slides in.
  if (!(hideKnown.value && status === 'known')) go(1)
  else flipped.value = false
}

function onKey(event: KeyboardEvent) {
  if (event.target instanceof HTMLInputElement || event.target instanceof HTMLSelectElement) return
  if (event.code === 'Space') {
    event.preventDefault()
    flipped.value = !flipped.value
  } else if (event.key === 'ArrowRight') go(1)
  else if (event.key === 'ArrowLeft') go(-1)
}

onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))

const statusLabel = computed(() => {
  if (!current.value) return ''
  const status = progress.statusOf(current.value.id)
  return t.value(status === 'new' ? 'statusNew' : status === 'learning' ? 'statusLearning' : 'statusKnown')
})
</script>

<template>
  <section class="study">
    <div class="filters">
      <label>
        {{ t('category') }}
        <select v-model="category">
          <option v-for="c in categories" :key="c" :value="c">{{ t(c) }}</option>
        </select>
      </label>
      <label class="checkbox">
        <input v-model="hideKnown" type="checkbox" />
        {{ t('hideKnown') }}
      </label>
    </div>

    <template v-if="current">
      <p class="counter">
        {{ index + 1 }} / {{ deck.length }}
        <span class="badge" :data-status="progress.statusOf(current.id)">{{ statusLabel }}</span>
      </p>

      <FlashCard :card="current" :flipped="flipped" @flip="flipped = !flipped" />
      <p class="hint">{{ t('flipHint') }}</p>

      <div class="actions">
        <button class="secondary" @click="go(-1)">← {{ t('prev') }}</button>
        <button class="learning" @click="mark('learning')">{{ t('stillLearning') }}</button>
        <button class="known" @click="mark('known')">{{ t('iKnowIt') }}</button>
        <button class="secondary" @click="go(1)">{{ t('next') }} →</button>
      </div>
    </template>

    <p v-else class="empty">{{ t('noCards') }}</p>
  </section>
</template>
