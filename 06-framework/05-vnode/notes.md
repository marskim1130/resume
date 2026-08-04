# 手写 VNode 对象 · 笔记

## 学习目标

- [ ] 独立写出实现
- [ ] 通过 `node --test` 测试
- [ ] 能讲清楚思路与复杂度

## 思路

（记录你的解题思路）

## 复杂度分析

- 时间：
- 空间：

## 坑点 / 心得

-



## 参考答案（写完再对照！）

> 以下内容来自原网页，先独立完成，再对照改进。

### 题目 DOM

```js
<div class="container">
  <img src="x1.png" />
  <p>hello</p>
</div>
```

### 参考答案

```js
const vnode = {
  tag: 'div',
  props: {
    class: 'container',
  },
  children: [
    {
      tag: 'img',
      props: {
        src: 'x1.png',
      },
    },
    {
      tag: 'p',
      props: {},
      children: ['hello'],
    },
  ],
}
```

> 📌 点评：VNode 是虚拟 DOM 的最小单元：tag 标签名、props 属性对象、children 子节点（元素数组或文本字符串）。Vue/React 的 diff 都建立在这样的结构上。
