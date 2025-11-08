ref 也可以对于HTMLDOM进行引用

```ts
import { ref, onMounted } from 'vue'

const triggerNode = ref(null)

onMounted(() => {
  console.log(triggerNode.value) // <div class="j-tooltip__trigger">123</div>
})
```

defineExpose可以暴露方法，比如`showTooltip`、`hideTooltip`、`toggleTooltip`等。
```ts
defineExpose<TooltipInstance>({
    'show':showTooltip,
    'hide':hideTooltip,
})
```

z
在父组件中可以通过`ref`来调用子组件的方法。
```ts
import { ref, onMounted } from 'vue'
import Tooltip from './tooltip.vue'

const tooltipRef = ref(null)

onMounted(() => {
  tooltipRef.value.show()
})

<template>
  <div>
    <Tooltip ref="tooltipRef" />
  </div>
</template>
```
