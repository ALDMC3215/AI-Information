import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

const rawBase =
  process.env.SITE_BASE ??
  (process.env.GITHUB_ACTIONS === 'true' ? '/AI-Information/' : '/');

const normalizedBase = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://aldmc3215.github.io',
  base: normalizedBase,
  trailingSlash: 'always',
  output: 'static',
  integrations: [react()],
  build: {
    format: 'directory',
  },
});
