# 第一步：创建 Store 实例
```TypeScript
import { defineStore } from 'pinia';

// 1. Define the store
export const useCounterStore = defineStore('counter', {
  // 2. State: The data of your store
  state: () => ({
    count: 0,
    name: 'Eduardo',
  }),
  // 3. Getters: Computed properties for your store
  getters: {
    doubleCount: (state) => state.count * 2,
  },
  // 4. Actions: Methods to change the state
  actions: {
    increment() {
      this.count++;
    },
    randomizeCounter() {
      this.count = Math.round(100 * Math.random());
    },
  },
});
```

# 第二步：在main.ts中引入`main.ts`
```
import { createPinia } from 'pinia';
import { createApp } from 'vue';
import App from './App.vue';

const pinia = createPinia();

const app = createApp(App);
app.use(pinia);
app.mount('#app');
```
# 第三步：在组件中使用Store
```vue
<template>
  <div>
    <h2>Pinia Counter Example</h2>
    <p>Current Count: {{ counter.count }}</p>
    <p>Double Count (Getter): {{ counter.doubleCount }}</p>
    <button @click="counter.increment()">Increment</button>
    <button @click="counter.randomizeCounter()">Randomize</button>
  </div>
</template>

<script setup lang="ts">
import { useCounterStore } from '../../stores/counter';

// Use the store
const counter = useCounterStore();

// 副作用函数，当counter变化以后，执行回调函数
counter.$subscribe((mutation, state) => {
  // mutation.type is the type of change (e.g., 'direct', 'patch object', 'patch function')
  // mutation.storeId is the ID of the store ('counter')
  // mutation.payload contains the details of the patch
  console.log(`[${mutation.storeId}]: ${mutation.type} mutation.`);
  console.log('New state:', state);

  // Example: Persist the new count to localStorage
  localStorage.setItem('counterState', JSON.stringify(state));
});
</script>
```

# 第五步：design pattern 副作用函数移出组件

```TS
import { PiniaPluginContext } from 'pinia';

// Pinia 会在创建每一个 store 的时候，都来运行一下 localStorageSync 这个函数。
// 并且，它传递的 context 对象中的 store，就是 'counter' store 的实例
export function localStorageSync({ store }: PiniaPluginContext){
    // 所以，这里的 store.$id 自然就是 'counter'
    const savedState = localStorage.getItem(store.$id); 
    if(savedState){
        store.$patch(JSON.parse(savedState));
    }
    // ...
}
```

如果想要监视其中某一个值，当值变化以后有副作用，可以使用watch，
注意使用watch一个object，需要使用`function`的形式

```ts
export function localStorageSync({store}:PiniaPluginContext){

    const savedState =localStorage.getItem(store.$id);
    if(savedState){
        store.$patch(JSON.parse(savedState));
    }
     
    // 当 store 发生变化时，同步到 localStorage
    store.$subscribe(()=>{
        localStorage.setItem(store.$id, JSON.stringify(store.$state));
        console.log("store 发生变化时，同步到 localStorage", store.$state);
        
         // 这里的 store 就是 counter store 的实例
         //您传递一个函数 () => store.count 时，您是在告诉 watch：“请监视这个函数返回的值”
         // 您都可以直接访问 store.count。这实际上是访问 store.state.count 的一个方便的快捷方式。Pinia 为我们处理了这种代理
        if(store.$id === 'counter'){
            watch(()=>store.count,(newValue,oldValue)=>{
                console.log(`进入了counter变化的副作用，counter值由${oldValue} 变为 ${newValue}`);
            });
        
        }    
    });
}
```

