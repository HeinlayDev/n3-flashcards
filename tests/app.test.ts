import { beforeEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import App from '../src/App.vue'

describe('App', () => {
  beforeEach(() => localStorage.clear())

  it('starts in Japanese and switches to English', async () => {
    const wrapper = mount(App, { global: { plugins: [createPinia()] } })
    expect(wrapper.text()).toContain('N3 単語カード')

    const en = wrapper.findAll('.lang-switch button').find((b) => b.text() === 'EN')!
    await en.trigger('click')
    expect(wrapper.text()).toContain('N3 Flashcards')
  })

  it('flips the card when clicked', async () => {
    const wrapper = mount(App, { global: { plugins: [createPinia()] } })
    const card = wrapper.find('.flashcard')
    expect(card.classes()).not.toContain('flipped')
    await card.trigger('click')
    expect(card.classes()).toContain('flipped')
  })
})
