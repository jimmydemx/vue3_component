Composable 有点像Angular中的service，可以在不同组件中使用。但是Composable 是一个函数，而不是一个类。

## 定义Composable

Composable 函数的定义和使用与普通函数相同，只是在函数中使用了Vue的响应式数据。

```typescript
import { ref } from 'vue';

export function useCounter() {
  const count = ref<number>(0);
  function increment() {
    count.value++;
  }
  return {
    count,
    increment
  }
}
```

## 使用Composable
```typescript
import { useCounter } from './useCounter';

export default {
  setup() {
    const { count, increment } = useCounter();
    return {
      count,
      increment
    }
  }
}
```


Angular中的service如果inject:root，是singleTon的，而Vue中的Composable 是每个组件实例都有一个独立的实例。
如果要使用singleTon的Composable，需要在函数外面定义一个变量，然后在组件中使用这个变量。

```typescript
import { ref, readonly } from 'vue';

// 1. Define the state OUTSIDE the composable function.
// This creates a single, module-level state.
const count = ref(0);

// 2. The composable function now acts as an INTERFACE to that shared state.
export function useCounter() {

  // The function to modify the shared state
  function increment() {
    count.value++;
  }

  // Return the shared state (often as readonly) and the functions to change it.
  return {
    count: readonly(count), // `readonly` prevents components from changing it directly
    increment,
  };
}
```

toRefs 可以将响应式对象转换为普通对象，但是普通对象的属性不是响应式的。
现在name变成了ref，age也变成了ref；都变成响应式
`注意`:如果不使用toRefs, 然后直接使用user.name和user.age, 那么name和age不是响应式的。
```typescript
import { toRefs } from 'vue';
const user = reactive({
  name: 'John Doe',
  age: 30,
});

const userRefs = toRefs(user);
console.log(userRefs.name.value); // 'John Doe'
console.log(userRefs.age.value); // 30



```
