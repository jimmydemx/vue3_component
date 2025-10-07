<template>
  <div>
    <h2>Pinia Counter Example</h2>
    <p>Current Count: {{ counter.count }}</p>
    <p>Double Count (Getter): {{ counter.doubleCount }}</p>
    <button @click="counter.increment()">
      Increment
    </button>
    <button @click="counter.randomizeCounter()">
      Randomize
    </button>
  </div>
</template>

<script setup lang="ts">
import { useCounterStore } from './counter';

// Use the store
const counter = useCounterStore();

counter.$subscribe((mutation: unknown, state: unknown) => {
  console.log('Pinia State Mutation:', mutation, state);
});
</script>