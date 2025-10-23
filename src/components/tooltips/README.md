Tooltip 组件

# 1.功能实现


```ts
<template>
  <div class="tooltip">
    <div class="tooltip-content">{{ content }}</div>
  </div>
</template>

```

关于里面的实现

```
//watch
props.manual->是否手动触发（event）
props.trigger->触发方式（hover,click,focus）
props.position->位置（top,bottom,left,right）
props.transition->过渡动画（fade,slide）
props.open-delay->打开延迟（ms）
props.close-delay->关闭延迟（ms）

showTooltipRef => 控制是否显示tooltip, 使用ppopinstance

// 向外暴露show 和hide 的方法

```


