import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const vercelProdUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : '';
  const siteUrl = (
    env.VITE_SITE_URL ||
    'https://jebin-weds-shada.vercel.app' ||
    vercelProdUrl
  ).replace(/\/+$/, '');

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
