# 传值方法1： 使用`defineProps`以及 `defineEmits` 进行`父子传值的`配置

- 子组件中使用`defineProps` 接收父组件传递过来的`props`
- 子组件中使用`defineEmits` 定义`emit` 事件
- 子组件中使用`props` 访问`props` 数据
- 子组件中使用`emit` 触发`emit` 事件
- 父组件使用`v-on`或者`@事件` 监听子组件触发的`emit` 事件



# 传值方法2： 使用`v-model` 进行`父子传值的`配置

- 子组件中使用`defineProps` 接收父组件传递过来的`props`
- 子组件中使用`defineEmits` 定义`emit` 事件
- 子组件中使用`props` 访问`props` 数据
- 子组件中使用`emit` 触发`emit` 事件
- 父组件使用`v-model` 监听子组件触发的`emit` 事件



# 传值方法3： 使用`v-bind` 进行`父子传值的`配置

# 传值方法4: 使用inject以及provide 进行`跨层级`配置