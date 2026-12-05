import { defineConfig } from 'astro/config'

import tailwind from '@astrojs/tailwind'

// https://astro.build/config
export default defineConfig({
  site: 'https://TODO-my-username.github.io',
  base: '/TODO-my-repo-name',
  integrations: [tailwind()],
})
