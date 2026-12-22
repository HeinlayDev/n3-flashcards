<script setup lang="ts">
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useSettingsStore } from './stores/settings'
import LanguageSwitch from './components/LanguageSwitch.vue'
import StudyView from './components/StudyView.vue'
import QuizView from './components/QuizView.vue'
import ProgressView from './components/ProgressView.vue'

type Tab = 'study' | 'quiz' | 'progress'

const { t } = storeToRefs(useSettingsStore())
const tab = ref<Tab>('study')

const tabs = [
  { id: 'study', label: 'tabStudy' },
  { id: 'quiz', label: 'tabQuiz' },
  { id: 'progress', label: 'tabProgress' },
] as const
</script>

<template>
  <header class="header">
    <h1>{{ t('appTitle') }}</h1>
    <LanguageSwitch />
  </header>

  <nav class="tabs" role="tablist">
    <button
      v-for="item in tabs"
      :key="item.id"
      role="tab"
      :aria-selected="tab === item.id"
      :class="{ active: tab === item.id }"
      @click="tab = item.id"
    >
      {{ t(item.label) }}
    </button>
  </nav>

  <main class="main">
    <StudyView v-if="tab === 'study'" />
    <QuizView v-else-if="tab === 'quiz'" />
    <ProgressView v-else />
  </main>
</template>
