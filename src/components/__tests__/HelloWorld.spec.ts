import { describe, it, expect } from 'vitest'

import { createApp } from 'vue'
import HelloWorld from '../HelloWorld.vue'

describe('HelloWorld', () => {
  it('renders properly', () => {
    const container = document.createElement('div')
    const app = createApp(HelloWorld, { msg: 'Hello Vitest' })
    app.mount(container)

    try {
      expect(container.querySelector('h1')?.textContent).toBe('Hello Vitest')
    } finally {
      app.unmount()
    }
  })
})
