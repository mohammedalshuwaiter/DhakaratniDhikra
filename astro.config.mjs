import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  site: 'https://dhakaratni-dhikra.netlify.app',
  output: 'static',
  integrations: [tailwind({
    applyBaseStyles: false,
  })],
});
