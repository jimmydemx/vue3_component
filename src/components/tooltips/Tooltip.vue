<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue';
import type { TooltipInstance, TooltipEmits, TooltipProps } from './types';
import { createPopper, type Instance } from '@popperjs/core';
import { useClickOutside } from './useClickOutside';
import { debounce } from 'lodash-es';
const props= withDefaults(defineProps<TooltipProps>(),{
  trigger: 'hover',
  transition: 'fade',
  manual: false,
  popperOptions: () => ({}),
  disabled:false,
  openDelay:0,
  closeDelay:0
  
});
const emit = defineEmits<TooltipEmits>();
// Props & Emits (adjust types as needed)
onMounted(()=>{
    console.log(props.content);
});

const showTooltipRef = ref(false);

const popperNodeRef = ref<HTMLElement>();
const triggerNode = ref<HTMLElement>();

let popperInstance :Instance | null = null;
let events:Record<string,()=>void> = reactive({});

const showTooltip = () => {
    showTooltipRef.value = true;
    emit('visible-change', true);
    console.log('showTooltip');
};
const hideTooltip = () => {
    showTooltipRef.value = false;
    emit('visible-change', false);
    console.log('hideTooltip');
};
const toggleTooltip=()=>{
    console.log('toggleTooltip');
    showTooltipRef.value = !showTooltipRef.value;
};

const openFinal = ()=>{
  closeDebounce.cancel();
  openDebounce();
};

const closeFinal= ()=>{
  openDebounce.cancel();
  closeDebounce();
};

const openDebounce = debounce(showTooltip,props.openDelay);
const closeDebounce = debounce(hideTooltip,props.closeDelay);

// use function useClickOutside
useClickOutside(triggerNode,closeDebounce);



// 处理properties 使用watch 监听变化
const attachEvents=()=>{
    // Clear existing events
    for (const key in events) {
        delete events[key];
    }
    if(props.trigger==='hover'){
        events['mouseenter']=openFinal;
        events['mouseleave']=closeFinal;
    }else if(props.trigger==='click'){
        events['click']=toggleTooltip;
    }
};

if(!props.manual){
attachEvents();
}

watch(()=>props.manual, (newVal) => {
    if (newVal) {
      events = {};
    }else{
        attachEvents();
    }
});


watch(()=>props.trigger,attachEvents, { immediate: true });

// computed
const popOptions = computed(()=>props.popperOptions?.placement || props.position || 'bottom');


// Watch
watch(popOptions, (newOptions) => {
    if (popperInstance) {
        popperInstance.setOptions({ placement: newOptions });
    }
});


watch(()=>showTooltipRef.value, (newVal) => {
    if (newVal) {
        if(!triggerNode.value || !popperNodeRef.value){
            return;
        }
        popperInstance = createPopper(triggerNode.value, popperNodeRef.value, {
            placement: popOptions.value,
        });
    } else {
        popperInstance?.destroy();
    }
},{flush:'post'});


// defineExpose 暴露方法
defineExpose<TooltipInstance>({
    'show':openDebounce,
    'hide':closeDebounce,
});


</script>

<template>
  <div
    class="j-tooltip"
  >
    <div
      ref="triggerNode"
      class="j-tooltip__trigger"
      v-on="events"
    >
      <slot />
    </div>

    <Teleport to="body">
      <!-- <Transition name="fade">  -->
      <div
        v-show="showTooltipRef"
        ref="popperNodeRef"
        class="j-tooltip__popper"
      >
        {{ props.content }}
        <slot name="content" />
      </div>
    <!-- </Transition> -->
    </Teleport> 
  </div>
</template>




<style scoped>
.component {
  padding: 16px;
}
</style>