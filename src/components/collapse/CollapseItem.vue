<script setup lang="ts">
import { computed, inject, ref } from 'vue';
import { collapseContextKey, type CollapseContext, type CollapseItemProps } from './types';

// Props & Emits (adjust types as needed)

defineOptions({
    name:'JCollapseItem' // 在 DevTools 中显示为 JCollapseItem
});


const _ref = ref<HTMLElement>();
defineExpose({
    ref:_ref
});


const collapseItemProps = defineProps<CollapseItemProps>();
const collapseItemDisabled = ref<boolean>(false);

// computed
const isActive = computed(() => {
    return activeNames.value.includes(collapseItemProps.name);
});

const disabled= computed(() => {
    return collapseItemProps.disabled || collapseItemDisabled.value;
});


// interact with template
const handleClick = () => {
    if(disabled.value){
        return;
    }
    console.log("click", collapseItemProps.name);
    handleItemClick(collapseItemProps.name);
};


// Inject provide part
const {activeNames, handleItemClick} = inject<Readonly<CollapseContext>>(collapseContextKey,{
    activeNames:ref([]),
    handleItemClick:()=>{}
});


// 动画部分
const transitionEvents: Record<string, (el: HTMLElement) => void> = {
  beforeEnter(el) {
    el.style.height = '0px';
    el.style.overflow = 'hidden';
  },
  enter(el) {
    el.style.height = `${el.scrollHeight}px`;
  },
  afterEnter(el) {
    el.style.height = '';
    el.style.overflow = '';
  },
  beforeLeave(el) {
    el.style.height = `${el.scrollHeight}px`;
    el.style.overflow = 'hidden';
  },
  leave(el) {
    el.style.height = '0px';
  },
  afterLeave(el) {
    el.style.height = '';
    el.style.overflow = '';
  }
};


</script>




<template>
  <div
    ref="_ref"
    class="j-collapse-item"
  >
    <div
      :id="`item-header-${collapseItemProps.name}`"
      class="j-collapse-item__header" 
      :class="{'is-disabled':disabled,
               'is-active':isActive
      }"
      @click="handleClick"
    >
      <slot name="title">
        {{ collapseItemProps.title }}
      </slot>
    </div>
    <Transition
      name="j-collapse"
      v-on="transitionEvents"
    >
      <div
        v-show="isActive"
        class="j-collapse-item__wrapper"
      >
        <div
          :id="`item-content-${collapseItemProps.name}`"
          class="j-collapse-item__content"
        >
          <slot>
            {{ collapseItemProps.content }}
          </slot>
        </div>
      </div>
    </Transition>

    <!-- <input
      :value="collapseItemProps.title"
      :disabled="collapseItemProps.disabled"
    >

    <input
      :value="collapseItemProps.content"
      :disabled="disabled"
    > -->
    <!-- <button
      name="Button"
      @click="handleClick"
    >
      Click
    </button> -->
  </div>
</template>

<style scoped>

</style>