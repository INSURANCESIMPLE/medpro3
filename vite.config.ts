import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';
import {
  generateRobotsTxt,
  generateSitemapXml,
  isRobotsPath,
  isSitemapPath,
  ROBOTS_CONTENT_TYPE,
  SITEMAP_CONTENT_TYPE,
} from './src/seoFiles';

function seoFilesPlugin(): Plugin {
  const writeGeneratedFiles = (outDir: string) => {
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'sitemap.xml'), generateSitemapXml(), 'utf8');
    fs.writeFileSync(path.join(outDir, 'robots.txt'), generateRobotsTxt(), 'utf8');
  };

  const serveGeneratedFiles = (
    req: { url?: string; method?: string },
    res: {
      statusCode: number;
      setHeader: (name: string, value: string) => void;
      end: (body?: string) => void;
    },
    next: () => void
  ) => {
    const pathname = (req.url || '/').split('?')[0] || '/';
    const method = (req.method || 'GET').toUpperCase();
    if (method !== 'GET' && method !== 'HEAD') {
      next();
      return;
    }

    if (isSitemapPath(pathname)) {
      const body = generateSitemapXml();
      res.statusCode = 200;
      res.setHeader('Content-Type', SITEMAP_CONTENT_TYPE);
      res.end(method === 'HEAD' ? undefined : body);
      return;
    }

    if (isRobotsPath(pathname)) {
      const body = generateRobotsTxt();
      res.statusCode = 200;
      res.setHeader('Content-Type', ROBOTS_CONTENT_TYPE);
      res.end(method === 'HEAD' ? undefined : body);
      return;
    }

    next();
  };

  return {
    name: 'seo-files',
    configureServer(server) {
      server.middlewares.use(serveGeneratedFiles);
    },
    configurePreviewServer(server) {
      server.middlewares.use(serveGeneratedFiles);
    },
    closeBundle() {
      writeGeneratedFiles(path.resolve(__dirname, 'dist'));
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), seoFilesPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
