inject和provide可以实现跨组件通信
- provide 可以在祖先组件中提供数据，inject 可以在后代组件中注入数据，需要使用provide('provideToken'，provideValue)
- inject 可以在后代组件中注入数据，而不需要通过 props 传递，需要使用inject('provideToken')

```
src/
└── component-talk/
    └── provide-inject/
        ├── ProviderComponent.vue
        ├── MiddleComponent.vue
        └── ConsumerComponent.vue
```     
如上面结构，ProviderComponent中不需要有ConsumerComponent，比如MiddleComponent中有ConsumerComponent，这样就会形成一个跨组件通信的链条；


```
// 在ProviderComponent中提供theme，加入readonly，确保theme不会被修改
provide('theme', readonly(theme));

// 在ConsumerComponent中注入theme
const theme = inject<Readonly<Ref<'light' | 'dark'>>>('theme', ref('light'));
```
- 这里的`theme` 是一个响应式数据，当`theme` 变化时候，所有注入了`theme` 的组件都会更新
- 这里的`theme` 是一个只读的响应式数据，这是一个`best practice`
- `ref('light')`是默认值，当祖先组件没有提供`theme` 时，会使用默认值