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
