<script setup lang="ts">
import { inject, ref } from 'vue';
import type { Ref } from 'vue';

// --- 3. Injecting the Data ---
// Use `inject` to get data provided by an ancestor.
// The key must match the key used in `provide`.
// It's good practice to provide a default value as the second argument.
const theme = inject<Readonly<Ref<'light' | 'dark'>>>('theme', ref('light'));
const toggleTheme = inject<() => void>('toggleTheme', () => console.warn('toggleTheme function was not provided'));

</script>

<template>
  <div class="component consumer">
    <h4>Consumer Component (Descendant)</h4>
    <p>I injected the theme directly. The current theme is: <strong>{{ theme }}</strong></p>
    <p>I can also call the function from the provider.</p>
    <button @click="toggleTheme">
      Toggle Theme from Consumer
    </button>
  </div>
</template>

<style scoped>
.consumer {
  border: 2px solid #28a745;
  padding: 16px;
  margin-top: 16px;
  background-color: rgba(40, 167, 69, 0.1);
  border-radius: 8px;
}
</style>