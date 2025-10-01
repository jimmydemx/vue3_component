<script setup lang="ts">
import { ref } from 'vue';
import Child from './child.vue';

const title = "FatherTitle";

const count = ref<number>(0);
function increment() {
  count.value++;
}
</script>

<template>
  <Child
    :title="title"
    :count="count"
    @reset="count=0"
  />


  <div class="component">
    <h2>ComponentTitle</h2>
    <p>当前计数: {{ count }}</p>
    <button @click="increment">
      增加
    </button>
  </div>
</template>

<style scoped>
.component {
  padding: 16px;
}
</style>