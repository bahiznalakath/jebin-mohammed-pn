import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = (env.VITE_SITE_URL || '').replace(/\/+$/, '');

  return {
    plugins: [
      react(),
      {
        name: 'absolute-og-urls',
        transformIndexHtml(html) {
          if (!siteUrl) return html;
          const ogUrlTag = `\n    <meta property="og:url" content="${siteUrl}/" />\n    <link rel="canonical" href="${siteUrl}/" />`;
          return html
            .replace(/content="\/og-invitation\.jpg"/g, `content="${siteUrl}/og-invitation.jpg"`)
            .replace('</head>', `${ogUrlTag}\n  </head>`);
        },
      },
    ],
  };
});
