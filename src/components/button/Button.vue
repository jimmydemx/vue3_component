<template>
  <button
    ref="_ref"
    :class="buttonClasses"
    :disabled="props.disabled"
    :autofocus="props.autofocus"
    :type="props.nativeType"
  >
    <slot />
  </button>
</template>

<script lang="ts">

export default defineComponent({
    name: 'JButton',
});
</script>


<script setup lang="ts">

import type { ButtonProps } from './types';
import { computed, defineComponent, defineProps, ref } from 'vue';

const props = withDefaults(defineProps<ButtonProps>(), {
    nativeType: 'button',
});

const buttonClasses = computed(() => {
  return [
    'j-button',
    props.type ? `j-button--${props.type}` : '',
    props.size ? `j-button--${props.size}` : '',
    {
      'is-plain': props.plain,
      'is-round': props.round,
      'is-circle': props.circle,
      'is-disabled': props.disabled,
    }
  ];
});

const _ref =ref<HTMLButtonElement>();
defineExpose({
    ref:_ref,
});


</script>

<style scoped>

</style>