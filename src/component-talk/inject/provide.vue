<script setup lang="ts">
import { provide, ref, readonly } from 'vue';
import Inject from './inject.vue';

// --- 1. State to be Provided ---
// A reactive ref for the theme (e.g., 'light' or 'dark')
const theme = ref<'light' | 'dark'>('light');

// A function to change the theme
function toggleTheme() {
  theme.value = theme.value === 'light' ? 'dark' : 'light';
}

// --- 2. Providing the Data ---
// Use `provide` to make data available to all descendant components.
// The first argument is the key (can be a string or a Symbol).
// It's a good practice to make provided reactive state `readonly`
// if you only want it to be mutated by the provider.
provide('theme', readonly(theme));
provide('toggleTheme', toggleTheme);
</script>

<template>
  <div
    class="component provider"
    :class="`theme-${theme}`"
  >
    <h2>Provider Component (Ancestor)</h2>
    <p>This component provides the current theme: <strong>{{ theme }}</strong></p>
    <button @click="toggleTheme">
      Toggle Theme
    </button>
    <hr>
    <p>It renders the Inject Component below:</p>
    <Inject />
  </div>
</template>

<style scoped>
.provider {
  border: 2px solid #007bff;
  padding: 16px;
  border-radius: 8px;
  transition: background-color 0.3s, color 0.3s;
}
.theme-light {
  background-color: #f8f9fa;
  color: #212529;
}
.theme-dark {
  background-color: #343a40;
  color: #f8f9fa;
}
hr {
  margin: 20px 0;
}
</style>