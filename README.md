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