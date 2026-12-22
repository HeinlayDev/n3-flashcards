import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import { messages, type MessageKey } from '../i18n/messages'
import type { Locale } from '../types'
import { loadJSON, saveJSON } from '../utils/storage'

const STORAGE_KEY = 'n3-flashcards:locale'

/** UI language. `t()` returns the text for the current language. */
export const useSettingsStore = defineStore('settings', () => {
  const locale = ref<Locale>(loadJSON<Locale>(STORAGE_KEY, 'ja'))

  const t = computed(() => (key: MessageKey) => messages[locale.value][key])

  function toggleLocale() {
    locale.value = locale.value === 'ja' ? 'en' : 'ja'
  }

  watch(locale, (value) => {
    saveJSON(STORAGE_KEY, value)
    document.documentElement.lang = value
  }, { immediate: true })

  return { locale, t, toggleLocale }
})
