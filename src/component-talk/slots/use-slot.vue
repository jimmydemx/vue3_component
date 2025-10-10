<script setup lang="ts">
import { ref } from 'vue';
import Slot from './Slot.vue';

const count  = ref<number>(0);
</script>

<template>
  <Slot>
    <template #header>
      <h2>ComponentTitle</h2>
    </template>
    <!-- slot to expose variables -->
  
    <template #user="{ user, isLoading }">
      <div v-if="isLoading">
        Loading...
      </div>
      <div v-else>
        <p>Name: {{ user.name }}</p>
        <p>Age: {{ user.age }}</p>
      </div>
    </template>
    <template #actions="{ submit }">
      <button @click="submit">
        Submit
      </button>
    </template>

    <!-- end slot to expose variables -->
    <div>
      This is the content of the content without name.
    </div>

    <template #footer>
      <p>当前计数: {{ count }}</p>
    </template>
  </Slot>
</template>

<style scoped>
.component {
  padding: 16px;
}
</style>