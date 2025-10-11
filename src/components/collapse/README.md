collapse 组件
## 功能：
- 有标题和内容的面板
- 实现折叠展开的功能
- 可以设置默认展开的面板
- 可以设置多个面板同时展开, 或者只展开一个面板，其他面板自动折叠


# 设计
需要展示一个或多个面板，每个面板有标题和内容。所以可以制作一个`Collapse`组件，包含多个`CollapseItem`组件。

```
<Collapse>
    <CollapseItem title="面板1">
        面板1的内容
    </CollapseItem>
    <CollapseItem title="面板2">
        面板2的内容
    </CollapseItem>
</Collapse>

```

# Collapse怎么样与CollapseItem进行通信

定义 `const collapseItemNames:Array<NameType> = ref<NameType[]>([])`,这一个数组管理collapseItem的name，当点击一个CollapseItem时，根据name来判断是否展开或折叠。
- 当点击一个CollapseItem时，判断其name是否在`collapseItemNames`中
- 如果在，说明是展开状态，点击后折叠
- 如果不在，说明是折叠状态，点击后展开
- 点击后，需要更新`collapseItemNames`数组，添加或删除对应的name


Collapse与CollapseItem进行通信是通过Inject和Provide，CollapseItem通过Inject获取Collapse提供的`activeNames`和`handleItemClick`函数，Collapse通过Provide提供`activeNames`和`handleItemClick`函数。