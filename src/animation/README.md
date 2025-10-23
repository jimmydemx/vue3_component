# 使用transition实现动画

可以使用Transition包裹需要动画的元素(v-show, v-if等)，比如CollapseItem的内容部分。
注意 `name='fade'`一定需要加，否则动画效果不生效。

```html
<Transition name="fade">
    <div v-show="active">
        内容
    </div>
</Transition>
```

然后再定义`fade`动画，在`style.css`中定义：
```css
.fade-enter-from, .fade-leave-to {
    opacity: 0;
}

.fade-enter-active, .fade-leave-active{
    transition: opacity 0.2s ease-in-out;
}

.fade-enter-to, .fade-leave-from {
    opacity: 1;
}
```

也可以定义其他动画，比如`slide`动画，实现元素的滑动效果。
```css
.slide-enter-from, .slide-leave-to {
    transform: translateY(-10px);
}

.slide-enter-active, .slide-leave-active{
    transition: transform 0.2s ease-in-out;
}

.slide-enter-to, .slide-leave-from {
    transform: translateY(0);
}
```

还可以使用钩子函数，比如在动画开始前或结束后执行一些操作。
```html
<Transition name="fade" @enter="handleEnter" @leave="handleLeave">
    <div v-show="active">
        内容
    </div>
</Transition>
```
```js
export default {
    methods: {
        handleEnter(el, done) {
            // 动画开始前执行的操作
            done()
        },
        handleLeave(el, done) {
            // 动画结束后执行的操作
            done()
        }
    }
}
```



问题：为什么下面动画效果不生效？


```html
<Transition
      name="j-collapse"
      v-on="transitionEvents"
    >
        <div
         v-show="isActive"
          :id="`item-content-${collapseItemProps.name}`"
          class="j-collapse-item__content"
        >
          <slot>
            {{ collapseItemProps.content }}
          </slot>
        </div>
    </Transition>
```
动画效果不生效的原因是，`v-show`会在元素显示和隐藏时添加和移除`display: none`样式，而`Transition`组件会监听`v-show`的变化，当元素显示时，会添加`enter-from`类名，当元素隐藏时，会添加`leave-to`类名。但是，`j-collapse-item__content`元素的高度是根据内容动态计算的，而`display: none`会导致元素的高度为0，所以动画效果不生效。


解决方法：
- 可以使用`v-if`代替`v-show`，因为`v-if`会在元素显示和隐藏时添加和移除元素，而不是添加和移除`display: none`样式。
- 可以增加一个wrapper元素，包裹`j-collapse-item__content`元素，然后对wrapper元素添加动画效果。


```html
    <Transition
      name="j-collapse"
      v-on="transitionEvents"
    >
      <div
        v-show="isActive"
        class="j-collapse-item__wrapper"
      >
        <div
          :id="`item-content-${collapseItemProps.name}`"
          class="j-collapse-item__content"
        >
          <slot>
            {{ collapseItemProps.content }}
          </slot>
        </div>
      </div>
    </Transition>

```