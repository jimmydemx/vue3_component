<script setup lang="ts">
import { onBeforeMount, ref, onMounted ,onBeforeUpdate,onUpdated,onBeforeUnmount,onUnmounted} from 'vue';
const count = ref<number>(0);
const divRef = ref<HTMLDivElement|null>(null);

// --- Creation Hooks ---
// `setup` itself is the equivalent of `beforeCreate` and `created`.
// There are no explicit onBeforeCreate or onCreated hooks in <script setup>.

onBeforeMount(()=>{
  console.log('beforeMount');
   console.log('DOM element is not available yet.'+divRef?.value);
});


onMounted(() => {
  // Called after the component has been mounted to the DOM.
  // This is the most commonly used hook for DOM manipulation,
  // fetching data, or setting up third-party libraries.
  console.log('--- onMounted ---');
  console.log(`The component is now mounted. Count is: ${divRef.value}`);
});

// --- Update Hooks ---
onBeforeUpdate(() => {
  // Called right before the component re-renders due to a reactive state change.
  // Useful for getting the state of the DOM before it's updated.
  console.log('--- onBeforeUpdate ---');
  console.log(`Component is about to update. Count is: ${count.value}`);
});

onUpdated(() => {
  // Called after the component has re-rendered.
  // The DOM is now in its updated state.
  // Avoid changing state here as it can cause an infinite loop.
  console.log('--- onUpdated ---');
  console.log(`Component has been updated. Count is now: ${count.value}`);
});

// --- Unmounting Hooks ---
onBeforeUnmount(() => {
  // Called right before a component instance is unmounted.
  // This is the ideal place to clean up any manually created side effects,
  // such as timers, event listeners, or third-party library instances.
  console.log('--- onBeforeUnmount ---');
  console.log('Cleaning up...');
});

onUnmounted(() => {
  // Called after the component has been unmounted.
  // All of its child components will also have been unmounted.
  console.log('--- onUnmounted ---');
  console.log('Component has been unmounted.');
});


function increment() {
  count.value++;
}
</script>

<template>
  <div
    ref="divRef"
    class="life-cycle-component"
  >
    <h2>life cycle component</h2>
    <p>当前计数: {{ count }}</p>
    <button @click="increment">
      增加
    </button>
  </div>
</template>

<style scoped>
.life-cycle-component {
  padding: 16px;
}
</style>