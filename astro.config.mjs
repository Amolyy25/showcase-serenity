// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const SITE = 'https://serenityfitness.fr';

// Pondération SEO par type de page (reprend les priorités de l'ancien site)
/** @param {string} url */
function weightFor(url) {
  const path = url.replace(SITE, '').replace(/\/$/, '') || '/';
  if (path === '/') return { priority: 1.0, changefreq: 'weekly' };
  if (path === '/services' || path.startsWith('/offres/') || path.startsWith('/villes/'))
    return { priority: 0.9, changefreq: 'weekly' };
  if (path === '/contact') return { priority: 0.8, changefreq: 'weekly' };
  if (path === '/apropos') return { priority: 0.6, changefreq: 'monthly' };
  if (path.startsWith('/legal/')) return { priority: 0.3, changefreq: 'yearly' };
  return { priority: 0.5, changefreq: 'monthly' };
}

// https://astro.build/config
export default defineConfig({
  site: SITE,
  integrations: [
    sitemap({
      serialize(item) {
        const { priority, changefreq } = weightFor(item.url);
        return /** @type {typeof item} */ ({ ...item, priority, changefreq });
      },
    }),
  ],
});
