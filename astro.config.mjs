import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import offline from './src/integracoes/offline.mjs';

export default defineConfig({
  integrations: [mdx(), offline()],
  server: { port: 4321 },
  devToolbar: { enabled: false },
});
