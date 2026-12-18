import assert from 'node:assert/strict';
import { build } from 'vite';
import { mkdtemp, readFile, writeFile, rm } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';

// Keep the temporary SSR bundle inside the project so external React imports resolve.
const dir = await mkdtemp(resolve('.seo-prerender-'));
try {
  await build({
    configFile: false,
    build: {
      ssr: 'scripts/prerender-home.tsx',
      outDir: dir,
      emptyOutDir: true,
      rollupOptions: { output: { entryFileNames: 'home.mjs' } },
    },
  });
  const { renderHome } = await import(pathToFileURL(join(dir, 'home.mjs')).href);
  const markup = renderHome();
  assert.ok(markup.includes('Find home tutors'));
  assert.ok(markup.includes('href="/tutors/guwahati"'));
  assert.ok(markup.includes('href="/tuition-jobs/guwahati"'));
  assert.ok(markup.includes('href="/about"'));
  assert.ok(markup.includes('Meet the founders'));
  const file = resolve('dist/index.html');
  const html = await readFile(file, 'utf8');
  assert.ok(html.includes('<div id="root"></div>'), 'Expected empty Vite root');
  await writeFile(file, html.replace('<div id="root"></div>', () => '<div id="root">' + markup + '</div>'));
  console.log('Public homepage pre-rendered into dist/index.html');
} finally {
  await rm(dir, { recursive: true, force: true });
}
