<script setup lang="ts">
import { ref, watch } from 'vue';
import CustomInput from './custom-input.vue';


const mesg =ref('');

watch(mesg,(newValue:string,oldValue:string)=>{
    console.log(newValue,oldValue);
});

// Props & Emits (adjust types as needed)

</script>

<template>
  <CustomInput v-model="mesg" />
</template>

<style scoped>
.component {
  padding: 16px;
}
</style>