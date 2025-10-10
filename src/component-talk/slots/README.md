# Basic Slot and Name Slot

- 使用name slot 使用 `name=xxx`来定义，然后使用的时候，需要使用 `<template #xxx>` 来定义slot的内容
- 使用basic slot 不需要定义name，直接使用 `<slot />` 来定义slot的内容，使用的时候，不需要使用 `<template>` 来定义slot的内容
- 注意： 一个组件可以有多个name slot，但是只能有一个basic slot
- 注意: <template tag 不能被其它tag包裹，比如不能被div包裹

```html
  <div>
    <slot name="header" /> // name slot 
    <slot />  // basic slot
    <slot name="footer" />
  </div>


  // 使用的时候
  <div>
    <template #header>
      <h2>ComponentTitle</h2>
    </template>

    // 注意:不能使用 <div>  <template #header><h2>ComponentTitle</h2> </template></div> 来包裹template内容

    <div>
      This is the content of the content without name. 
    </div>
    <template #footer>
      <p>当前计数: {{ count }}</p>
    </template>
  </div>
```


# Slot to expose vairables and functions

- 可以在slot中暴露变量和函数，然后在使用slot的组件中使用这些变量和函数
- 暴露变量和函数的方式是在slot中使用 `:xxx="yyy"` 来定义，其中xxx是slot的name，yyy是一个对象，对象的属性就是暴露的变量和函数，属性的值就是变量和函数的实现
- 在使用slot的组件中，使用 `#xxx="yyy"` 来定义slot的内容，其中xxx是slot的name，yyy是一个对象，对象的属性就是slot中暴露的变量和函数，属性的值就是变量和函数的实现




# Ref Slot



