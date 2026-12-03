import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'

// Served from GitHub Pages at https://blog.xiaomo.info/intel-brew/ (see src/lib/seo.ts); Start derives the router basepath from `base`.
export default defineConfig({
  base: '/intel-brew/',
  resolve: { tsconfigPaths: true },
  plugins: [
    tailwindcss(),
    tanstackStart({
      prerender: { enabled: true, crawlLinks: true, failOnError: true },
      sitemap: { enabled: false },
    }),
    viteReact(),
  ],
})
