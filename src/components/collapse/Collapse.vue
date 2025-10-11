<script setup lang="ts">
import { onMounted, provide, ref, type Ref } from 'vue';
import { collapseContextKey, type CollapseContext, type CollapseEmits, type CollapseProps, type NameType } from './types';
defineOptions({
    name:'JCollapse'
});


// Props and emits:
const {modelValue,defaultActive,accordion}=withDefaults(defineProps<CollapseProps>(),{
    modelValue:()=>[] as NameType[],
    defaultActive: ()=>[] ,
    accordion: false,
});
const emits= defineEmits<CollapseEmits>();


const activeNames:Ref<Array<NameType>> = ref<NameType[]>([]);
const handleItemClick=(item:NameType)=>{
    if(accordion){
        activeNames.value = activeNames.value.includes(item) ? [] : [item];
        
    }else{
        if(activeNames.value.includes(item)){
        activeNames.value = activeNames.value.filter(i=>i!==item);
    }else{
        activeNames.value = [...activeNames.value,item];
    }
    }
    
emits('update:modelValue',activeNames.value);
    emits('change',activeNames.value);
    console.log(activeNames.value);
};

// 初始化activeNames
onMounted(()=>{
    activeNames.value = modelValue;
    if(accordion){
        activeNames.value = defaultActive.length ? defaultActive : activeNames.value.slice(0,1);
    }
});


//Provide 
provide<CollapseContext>(collapseContextKey,{
    activeNames:activeNames,
    handleItemClick:handleItemClick
});
</script>

<template>
  <div class="j-collapse">
    <slot />
  </div>
</template>

<style scoped>
.component {
  padding: 16px;
}
</style>