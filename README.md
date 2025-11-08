# Vue 3 + TypeScript + Vite

This template should help get you started developing with Vue 3 and TypeScript in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about the recommended Project Setup and IDE Support in the [Vue Docs TypeScript Guide](https://vuejs.org/guide/typescript/overview.html#project-setup).


# start

```bash
# node 20.19
npm vite

```

# vs code 配置

> 打开命令面板（Ctrl+Shift+P / Cmd+Shift+P）
> 选择`Snippets: Configure Snippets` 然后选择vue, 打开`vue.json`, 贴入下面代码


```json
{
  "Vue 3 SFC (TypeScript + Script Setup)": {
    "prefix": "vue3",
    "body": [
      "<script setup lang=\"ts\">",
      "import { ref } from 'vue';",
      "",
      "// Props & Emits (adjust types as needed)",
      "interface Props { ${1: /* propName: type */ } }",
      "const props = defineProps<Props>();",
      "const emit = defineEmits<{ (e: 'update', value: any): void }>();",
      "",
      "const ${2:count} = ref<number>(0);",
      "function ${3:increment}() {",
      "  ${2:count}.value++;",
      "}",
      "</script>",
      "",
      "<template>",
      "  <div class=\"${4:component}\">",
      "    <h2>${5:ComponentTitle}</h2>",
      "    <p>当前计数: {{ ${2:count} }}</p>",
      "    <button @click=\"${3:increment}\">增加</button>",
      "  </div>",
      "</template>",
      "",
      "<style scoped>",
      ".${4:component} {",
      "  padding: 16px;",
      "}",
      "</style>"
    ],
    "description": "Vue 3 single file component template with TypeScript and <script setup>"
  }
}


```

在任何`vue`文件中输入`vue3` 即可触发代码片段

# 项目结构

```bash
├── index.html 
├── main.ts
├── src
│   ├── component-talk
│   │   ├── direct-family
│   │   │   ├── child.vue
│   │   │   ├── father.vue
│   │   │   ├── README.md
```

注意入口文件是`index.html`，此文件直接关联`main.ts`


# 插件推荐
volar



# eslint 配置

```bash
npm install eslint --save-dev
npx eslint --version
npm init @eslint/config

```

在vscode的`setting.json` 中添加如下配置, 可以在保存时自动修复eslint错误

```json
{
    "editor.codeActionsOnSave":{
        "source.fixAll.eslint": "explicit"
    }
}
```
对于eslint.config.ts 可以进行如下配置:
```typescript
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
  js.configs.recommended, // 自动导入推荐配置
  ...tseslint.configs.recommended,
  ...pluginVue.configs["flat/recommended"],

  // **This is the critical part that was missing**  关键，告诉对于vue文件进行typescript的parse
  // It tells ESLint to use the TypeScript parser for .vue files.
  {
    files: ["**/*.vue"],
    languageOptions: {
      parserOptions: {
        parser: tseslint.parser,
      },
    },
  },

  // Custom rules and settings for your project //下面是自定义没配置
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
    }
  }
);

```



# 什么会拖慢开发

1，有时候效果显示不出来 -重启电脑
2，




# Test 

```bash
npm install -D vitest
# 在做测试的时候使用
npx vitest example // example 是测试的一部分就可以了

```