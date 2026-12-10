// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // 部署域名，@astrojs/sitemap 依赖此配置生成 sitemap。
  site: 'https://energystoragescience.com/',

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [sitemap()]
});