<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useSettingsStore } from '../stores/settings'

const settings = useSettingsStore()
const { locale } = storeToRefs(settings)
</script>

<template>
  <div class="lang-switch" role="group" aria-label="Language">
    <button :class="{ active: locale === 'ja' }" @click="locale = 'ja'">日本語</button>
    <button :class="{ active: locale === 'en' }" @click="locale = 'en'">EN</button>
  </div>
</template>
