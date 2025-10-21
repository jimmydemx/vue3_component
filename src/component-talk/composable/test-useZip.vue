<script setup lang="ts">
import { ref } from 'vue';
import { useZip } from './useZip';

// Props & Emits (adjust types as needed)

const user =ref<string>('');
const counter = ref<number>(0);

useZip([user,counter],()=>{
    console.log("RUN THIS FUNCTION");
});

</script>

<template>
  <button @click="user=user+'U'">
    User
  </button>
  <button @click="counter++">
    Counter
  </button>
</template>

<style scoped>
.component {
  padding: 16px;
}
</style>