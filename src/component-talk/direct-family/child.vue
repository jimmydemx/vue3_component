<script setup lang="ts">
import { ref } from 'vue';

// Props & Emits (adjust types as needed)

interface Props {  
    title?: string;
    count: number;
 }
const props = defineProps<Props>();

//-------------------------------------------------------//

// 1. Define the events this component can emit

const emit = defineEmits(['reset']);
 
// 2. Use the emit function to trigger the event
function resetCount() {
  emit('reset', 0);
}

const count = ref<number>(props.count);
function increment() {
  count.value++;
}
</script>

<template>
  <div class="child-component">
    <h2>{{ props.title }}</h2>
    <p>count from Parent: {{ props.count }}</p>
    <p>count from itself: {{ count }}</p>
    <button @click="increment">
      增加
    </button>
    <button @click="resetCount">
      重置
    </button>
  </div>
</template>

<style scoped>
.child-component {
 border: 1px solid #ccc;
  padding: 16px;
  margin-top: 16px;
  background-color: #f9f9f9;
}
</style>