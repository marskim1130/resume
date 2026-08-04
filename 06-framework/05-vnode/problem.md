# 手写 VNode 对象

> 来源：[面食派 · JS 手写代码](https://www.mianshipai.com/docs/written-exam/JS-writing.html)

## 题目

手写一个 VNode 对象，表示如下 DOM 节点：

```html
<div class="container">
  <img src="x1.png" />
  <p>hello</p>
</div>
```

## 要求

- 在 `solution.js` 中定义 `vnode` 对象并导出，运行 `node --test` 验证
- VNode 结构：`{ tag, props, children }`

## 提示

- 文本节点直接存字符串（如 `children: ['hello']`）
- 叶子标签（img）没有 children 可不写或为空
