Best Practices

# 1, 单项数据流

- 任何“数据修改”应只发生在最上层负责管理状态的地方（store 或父组件）。不要在`多个子组件`中直接修改`同一状态`。
- 父组件的状态来源可以来自`ref`或者`reactive`,`pinia`或者`composable`函数, 父组件也尽量把状态逻辑封装在`composable`或者`stores`中。
- 任何组件的状态都应该是单向的，即只能从父组件传递到子组件，不能从子组件传递到父组件。(使用props传递的ref在子组件中都需要是`Readonly`的)

例子：重构下面的代码，把状态逻辑封装在`composable`函数中。
```ts
<!-- ProductContainer.vue -->
<template>
  <ProductList :products="products" @select="onSelect" />
</template>

<script setup>
import { ref, onMounted } from 'vue'
import ProductList from './ProductList.vue'
import { fetchProducts } from '@/api'

const products = ref([])

onMounted(async () => {
  products.value = await fetchProducts()
})

function onSelect(product) {
  console.log('Selected:', product)
}
</script>
```

分析问题：
状态管理： products,onMounted，可以把它们封装在`composable`函数中。

```ts
// useProducts.ts
import { ref, onMounted } from 'vue'
import { fetchProducts } from '@/api'

export function useProducts() {
  const products = ref([])
  const selected = ref(null)

  async function load() {
    products.value = await fetchProducts()
  }

  function select(product) {
    selected.value = product
  }

  onMounted(load)

  return { products, selected, load, select }
}


// ProductContainer.vue
<template>
  <ProductList :products="products" @select="onSelect" />
</template>

<script setup>
import { useProducts } from '@/composables/useProducts'

const { products, selected, load, select } = useProducts()

function onSelect(product) {
  console.log('Selected:', product)
}
</script>

```

这样可以把展示模块以及状态逻辑封装在不同的模块中，提高代码的可维护性。

Composable 本身也可以组合
```ts
export function useProductFeature() {
  const { products, load } = useProducts()
  const { cart, addToCart } = useCart()
  const total = computed(() => cart.value.length)

  return { products, load, cart, addToCart, total }
}
```




# 2, computed 应该使用纯函数，不产生副作用


```js

const doubleCount=computed(()=>count*2)

const doubleCount=computed(()=>{
    // 不要修改其它外部状态，比如:修改count状态
    // count++
    return count*2
})
```


# 3. watch 用于副作用操作
避免watch一个状态变化，然后在回调函数中修改其它状态，导致循环调用。
```js
watch(count, (newCount, oldCount) => {
    // 不要在watch回调函数中修改其它状态，比如:修改count状态
    // count++
})
```




# 7, 典型架构层级

```bash
/src
├─ api/            # 所有 HTTP 调用
├─ composables/    # 可复用逻辑模块（useXXX）
├─ stores/         # pinia 全局状态
├─ components/     # 基础展示组件
├─ features/       # 按业务模块分组组件
├─ views/          # 页面级容器
├─ router/         # 路由定义
└─ utils/          # 工具函数
```