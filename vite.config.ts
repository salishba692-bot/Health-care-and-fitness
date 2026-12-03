import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';

function vercelDomainSeoPlugin(): Plugin {
  return {
    name: 'carehub-vercel-domain-seo',
    closeBundle() {
      const rawSiteUrl =
        process.env.SITE_URL ||
        (process.env.VERCEL_PROJECT_PRODUCTION_URL
          ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
          : '') ||
        (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '');

      if (!rawSiteUrl) return;
      const targetOrigin = rawSiteUrl.replace(/\/+$/, '');
      const defaultOrigin = 'https://ais-pre-3i3qpvwxfykjdutwajqb74-880748617521.asia-east1.run.app';
      const distDir = path.resolve(__dirname, 'dist');

      for (const fileName of ['sitemap.xml', 'robots.txt', 'index.html']) {
        const filePath = path.join(distDir, fileName);
        if (fs.existsSync(filePath)) {
          const content = fs.readFileSync(filePath, 'utf-8');
          if (content.includes(defaultOrigin)) {
            fs.writeFileSync(filePath, content.split(defaultOrigin).join(targetOrigin), 'utf-8');
          }
        }
      }
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), vercelDomainSeoPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
