import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Link-preview crawlers need absolute URLs, so the public address of the site goes into index.html.
  const siteUrl = (loadEnv(mode, '.', 'VITE_').VITE_SITE_URL ?? '').replace(/\/$/, '')

  return {
    plugins: [
      react(),
      {
        name: 'site-url',
        transformIndexHtml: (html) => html.replace(/%SITE_URL%/g, siteUrl),
      },
    ],
  }
})
