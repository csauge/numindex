import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://numindex.org',
  trailingSlash: 'never',
  build: {
    format: 'file'
  },
  integrations: [sitemap({
    filter: (page) => page !== 'https://numindex.org/',
    customPages: ['fr', 'en'].flatMap((l) => [
      `https://numindex.org/${l}`,
      ...['acteurs', 'evenements', 'contenus', 'outils'].map((s, i) =>
        `https://numindex.org/${l}/${l === 'fr' ? s : ['actors', 'events', 'contents', 'tools'][i]}`
      ),
      `https://numindex.org/${l}/carte`,
    ]),
    i18n: {
      defaultLocale: 'fr',
      locales: {
        fr: 'fr',
        en: 'en'
      }
    }
  })],
  output: 'server',
  adapter: cloudflare({
    imageService: 'compile', // Optimizes images at build time
    platformProxy: {
      enabled: true,
    },
  }),
  vite: {
    plugins: [tailwindcss()],
    server: {
      allowedHosts: ['purebred-panic-come.ngrok-free.dev']
    },
    optimizeDeps: {
      include: ['browser-image-compression'],
    },
    ssr: {
      external: ['http', 'https', 'url', 'events', 'timers', 'stream'],
    },
  },
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en'],
    routing: {
      prefixDefaultLocale: true
    }
  },
  redirects: {
    '/admin': '/fr/admin',
    '/propose': '/fr/propose',
  }
});