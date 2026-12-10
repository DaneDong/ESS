// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // 部署域名，@astrojs/sitemap 依赖此配置生成 sitemap。
  // TODO: 上线前替换为真实站点域名。
  site: 'https://example.com',

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [sitemap()]
});