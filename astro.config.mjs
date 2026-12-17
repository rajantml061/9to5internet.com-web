import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  site: 'https://9to5internet.com',
  output: 'server',
  adapter: cloudflare(),
});
