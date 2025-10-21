<script setup lang="ts">
import { ref } from 'vue';
import { useZip } from './useZip';
import { useZip as useZip_alternative } from './useZip-alternative';
// Props & Emits (adjust types as needed)

const user =ref<string>('');
const counter = ref<number>(0);

useZip([user,counter],()=>{
    console.log("RUN THIS FUNCTION");
});


useZip_alternative([user,counter],()=>{
  console.log("use Alternative to Run this function.");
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