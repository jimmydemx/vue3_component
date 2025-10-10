<script setup lang="ts">

// Props & Emits (adjust types as needed)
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

<style scoped>
.component {
  padding: 16px;
}
</style>