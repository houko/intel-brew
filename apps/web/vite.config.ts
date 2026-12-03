import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'

// Served from GitHub Pages at https://houko.github.io/intel-brew/; Start derives the router basepath from `base`.
export default defineConfig({
  base: '/intel-brew/',
  resolve: { tsconfigPaths: true },
  plugins: [
    tanstackStart({
      prerender: { enabled: true, crawlLinks: true, failOnError: true },
      sitemap: { enabled: false },
    }),
    viteReact(),
  ],
})
