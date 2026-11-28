import { defineConfig, type Plugin } from 'vite';
import { resolve } from 'node:path';
import { localApi } from './demo/local';
import { publicSeo } from './backend/seo';

function demoBackend(): Plugin {
  const install: NonNullable<Plugin['configureServer']> = (server) => {
    server.middlewares.use(localApi(resolve('.demo-data'), (error) => server.config.logger.error(error)));
  };
  return { name: 'shikshak-demo-api', configureServer: install, configurePreviewServer: install };
}
// Keep the deployed asset identical to the Worker response, even when
// Cloudflare serves the static asset rather than invoking the Worker.
function generatedSitemap(): Plugin {
  return {
    name: 'shikshak-generated-sitemap',
    apply: 'build',
    async generateBundle() {
      const response = publicSeo(new Request('https://shikshak.co.in/sitemap.xml'));
      if (!response || !response.ok) throw new Error('Failed to generate sitemap');
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: await response.text() });
    },
  };
}
export default defineConfig({ plugins: [demoBackend(), generatedSitemap()] });
