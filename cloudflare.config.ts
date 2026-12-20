import { defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'jewel-mandhir',
    compatibilityDate: '2026-12-20',
    assets: {
      notFoundHandling: 'single-page-application',
    },
    // Future production setup:
    // - Add entrypoint + observability (logs, traces, issues) when adding backend API / AI model integration
    // - Add custom domains, routes, and bindings once client Cloudflare details are confirmed
  },
})
