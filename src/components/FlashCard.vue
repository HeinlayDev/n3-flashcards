<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useSettingsStore } from '../stores/settings'
import type { Card } from '../types'

defineProps<{ card: Card; flipped: boolean }>()
defineEmits<{ flip: [] }>()

const { t } = storeToRefs(useSettingsStore())
</script>

<template>
  <button class="flashcard" :class="{ flipped }" :aria-pressed="flipped" @click="$emit('flip')">
    <span class="face front">
      <span class="word">{{ card.word }}</span>
    </span>
    <span class="face back">
      <span class="reading">{{ card.reading }}</span>
      <span class="label">{{ t('meaning') }}</span>
      <span class="meaning">{{ card.meaning }}</span>
      <span class="label">{{ t('example') }}</span>
      <span class="example">{{ card.example }}</span>
      <span class="example-meaning">{{ card.exampleMeaning }}</span>
    </span>
  </button>
</template>
