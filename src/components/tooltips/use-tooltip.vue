<script setup lang="ts">
import { ref } from 'vue';
import Tooltip from './Tooltip.vue';

// Props & Emits (adjust types as needed)

const content = ref<string>('这是一个提示信息');

</script>

<template>
  <Tooltip
    :content="content"
    :disabled="true"
    trigger="hover"
    position="top"
    transition="fade"
    :open-delay="500"
  >
    <div>
      这是一个使用Tooltip组件的示例
    </div>
  </Tooltip>
</template>

  <style scoped>
    .component {
    padding: 16px;
    
    }
  </style>
