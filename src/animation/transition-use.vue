<script setup lang="ts">
import { ref } from 'vue';

// Props & Emits (adjust types as needed)
const show = ref<boolean>();

</script>

<template>
  <Transition name="fade">
    <div v-show="show">
      <div>
        fwefwefwef    
      </div>
    </div>
  </Transition>

  <button @click="show=!show">
    点这里
  </button>
</template>

<style scoped>
.component {
  padding: 16px;
}


.fade-enter-from,
.fade-leave-to{
  opacity: 0;
}

.fade-enter-active,
.fade-leave-active{
  transition: opacity 3s ease-in-out;
}
.fade-enter-to,.fade-leave-from{
    opacity: 1;
}

</style>