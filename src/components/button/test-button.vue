<script setup lang="ts">
import { onMounted, ref } from 'vue';
import Button from './Button.vue';
import type { ButtonInstance } from './types';

const buttonRef= ref<ButtonInstance | null>(null);

onMounted(() => {
  console.log(buttonRef.value?.ref);
});

</script>


<template>
  <div>
    <Button ref="buttonRef">
      Test Button
    </Button>
    <Button type="success">
      Test Button 1
    </Button>

    <Button type="danger">
      Test Button 2
    </Button>

    <Button type="info">
      Test Button 2
    </Button>

    <Button type="primary">
      Test Button 2
    </Button>
  </div>

  <div>
    <Button
      ref="buttonRef"
      :plain="true"
    >
      Test Button
    </Button>
    <Button
      type="success"
      :plain="true"
    >
      Test Button 1
    </Button>

    <Button
      type="danger"
      :plain="true"
    >
      Test Button 2
    </Button>

    <Button
      type="info"
      :plain="true"
    >
      Test Button 2
    </Button>

    <Button
      type="primary"
      :plain="true"
    >
      Test Button 2
    </Button>
  </div>
</template>




<style scoped>
.component {
  padding: 16px;
}
</style>