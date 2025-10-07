import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import pluginVue from "eslint-plugin-vue";

// The tseslint.config helper provides type-safety for your config
export default tseslint.config(
  // Global ignores
  {
    ignores: ["dist/", "node_modules/"],
  },
  
  // Base configs
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...pluginVue.configs["flat/recommended"],

  // **This is the critical part that was missing**
  // It tells ESLint to use the TypeScript parser for .vue files.
  {
    files: ["**/*.vue"],
    languageOptions: {
      parserOptions: {
        parser: tseslint.parser,
      },
    },
  },

  // Custom rules and settings for your project
  {
    languageOptions: {
      globals: {
        ...globals.browser, // Assumes browser environment
      },
    },
    rules: {
      // Enforce semicolons, will auto-fix
      "semi": ["error", "always"],
      
      // It's common to disable this rule for the main App.vue file
      "vue/multi-word-component-names": "off",
    },
  }
);