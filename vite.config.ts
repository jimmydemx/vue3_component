import postcssFor  from 'postcss-for';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import postcssEach  from 'postcss-each';

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  css: { // 2. Add the css configuration block
    postcss: {
      plugins: [
        postcssEach(),
        postcssFor()
      ]
    }
  }
});
