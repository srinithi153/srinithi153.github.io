import { existsSync } from 'node:fs';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { site } from './src/data/site.ts';

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Writes the title and metadata into index.html from src/data/site.ts, so crawlers see them without JavaScript. */
function siteMeta(): Plugin {
  return {
    name: 'site-meta',
    transformIndexHtml(html) {
      const title = escape(`${site.name}, ${site.role.toLowerCase()}`);
      const description = escape(site.seoDescription);
      const url = site.url.replace(/\/$/, '');
      const tags = [
        `<title>${title}</title>`,
        `<meta name="description" content="${description}" />`,
        `<meta property="og:type" content="website" />`,
        `<meta property="og:title" content="${title}" />`,
        `<meta property="og:description" content="${description}" />`,
        ...(url
          ? [
              `<link rel="canonical" href="${url}/" />`,
              `<meta property="og:url" content="${url}/" />`,
            ]
          : []),
        ...(url && existsSync('public/og-image.jpg')
          ? [`<meta property="og:image" content="${url}/og-image.jpg" />`, `<meta name="twitter:card" content="summary_large_image" />`]
          : []),
      ];
      return html.replace('<!-- site-meta -->', tags.join('\n    '));
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), siteMeta()],
});
