# 使用transition实现动画

可以使用Transition包裹需要动画的元素(v-show, v-if等)，比如CollapseItem的内容部分。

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
