/** Depois do build, grava dist/sw.js com a lista de tudo que precisa ficar disponível sem internet. */
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const andar = (d) => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? andar(join(d, n)) : [join(d, n)]));

export default () => ({
  name: 'offline',
  hooks: {
    'astro:build:done': ({ dir, logger }) => {
      const raiz = fileURLToPath(dir);
      const hash = createHash('sha1');
      const urls = andar(raiz)
        .filter((f) => !f.endsWith('sw.js'))
        .sort()
        .map((f) => {
          hash.update(readFileSync(f));
          const u = '/' + relative(raiz, f).replace(/\\/g, '/');
          return encodeURI(u.endsWith('/index.html') ? u.slice(0, -10) : u);
        });
      const nome = `curso-${hash.digest('hex').slice(0, 10)}`;
      writeFileSync(
        join(raiz, 'sw.js'),
        `const CACHE = '${nome}';
const URLS = ${JSON.stringify(urls)};
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(URLS)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const guardado = () => caches.match(e.request, { ignoreSearch: true, ignoreVary: true });
  // Arquivos com código no nome nunca mudam; páginas tentam a rede primeiro para pegar versão nova.
  if (u.pathname.startsWith('/_astro/')) e.respondWith(guardado().then((r) => r || fetch(e.request)));
  else e.respondWith(fetch(e.request).catch(() => guardado().then((r) => r || caches.match('/404.html'))));
});
`,
      );
      logger.info(`sw.js com ${urls.length} arquivos`);
    },
  },
});
