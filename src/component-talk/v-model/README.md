v-model是一个语法糖，它可以在一般元素上使用，也可以在组件上使用。

## 在一般元素上使用v-model
一般元素上使用v-model时，会自动绑定`value`属性，并且会监听`input`事件。
```html
<input v-model="message" />
//同等于
<input :value="message" @input="message = $event.target.value" />
```

## 在自定义组件上使用v-model

要实现自定义组件v-model. 需要定义`modelValue`属性，并且监听`update:modelValue`事件。
```html
<custom-input v-model="message" />
//同等于
<custom-input :modelValue="message" @update:modelValue="message = $event" />
```

需要:
- 在父组件使用ref定义message状态
- 在子组件中定义`modelValue`属性，并且监听`update:modelValue`事件。

```ts
<script setup lang="ts">
import { defineProps, defineEmits } from 'vue'

interface CustomMessage{
    modelValue: string;
}
const message = defineProps<CustomMessage>();
const emitter = defineEmits<{(e:'update:modelValue', value: string):void}>();

const inputEmitter =(event:InputEvent)=>{
    const target = event.target as HTMLInputElement;
    console.log(event);
    emitter('update:modelValue',target.value);
};
</script>

<template>
  <input
    type="text"
    :value="message.modelValue"
    @input="inputEmitter"
  >
</template>
```
