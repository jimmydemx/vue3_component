# 使用动态生成的组件
对于某一些组件，我们可以使用动态组件来实现。因为具体生成的组件需要在runtime时候才能确定。

is接受可以是：
- 组件的名称: 组件的名称可以是字符串
- 组件的构造函数
- vNode: Vue可以使用vNode来动态生成组件。

```HTML
<template>
  <div>
    <component :is="componentName" />
  </div>
</template>
```

如果value.label是一个vNode，那么我们可以直接使用component来渲染。
如果value.label不是object,就可以使用v-else来渲染。
```HTML
<component :is="value.label"
v-if="typeof value.label === 'object'"/>
<template v-else>
    {{ value.label }}
</template>
```