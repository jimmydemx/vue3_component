<script setup lang="ts">

import { ref } from 'vue';

const user = ref({
  name: 'John Doe',
  age: 30,
});
const isLoading = ref(false);

const handleSubmit = (e: Event) => {
  e.preventDefault();
  console.log('Form submitted');
};

</script>

<template>
  <div>
    <slot name="header" />
    <slot />

    <!-- slot to expose variables -->
    <div>
      <slot
        name="user"
        :user="user"
        :is-loading="isLoading"
      />
      <slot
        name="actions"
        :submit="handleSubmit"
      />
    </div>

    <!-- end slot to expose variables -->
    <slot name="footer" />
  </div>
</template>

<style scoped>
.component {
  padding: 16px;
}
</style>