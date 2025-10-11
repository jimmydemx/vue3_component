button 组件

# Class 命名规则

> class='j-button j-button--primary j-button--large is-plain is-round is-disabled'


## css 的结构
- 定义 `vars.css` 创建`:root`通用的变量，比如颜色、字体大小、间距等，
- 在每个组件中创建 `style.css` 创建组件的样式，比如按钮的不同状态的样式、不同大小的样式等，因为css是overwrite的，所以先创建通用的样式，然后再创建组件特有的样式
- 使用 `index.css` 引入 `vars.css` 和 `style.css`等

## 确定button的输入输出
button 有对应不同的样式的button，大小，是否禁用等输入，是否plain，等对于不同的属性，可以定义一个`interface`

