# 手写 class 继承

> 来源：[面食派 · JS 手写代码](https://www.mianshipai.com/docs/written-exam/JS-writing.html)

## 题目

某网页中有三种菜单：`button menu`、`select menu`、`modal menu`。

共同点：
- 都有 `title`、`icon` 属性
- 都有 `isDisabled()` 方法（直接返回 `false`）
- 都有 `exec()` 方法，执行菜单逻辑

不同点：
- button menu：`exec()` 时打印 `'hello'`
- select menu：`exec()` 返回数组 `['item1', 'item2', 'item3']`
- modal menu：`exec()` 返回 DOM Element `<div>modal</div>`

请用 ES6 语法写出这三种菜单的 class。

## 要求

- 在 `solution.js` 中完成实现，运行 `node --test` 验证
- 测试环境无 DOM，`ModalMenu.exec` 可用 `document.createElement`（测试中 mock）

## 提示

- 抽一个 `BaseMenu` 基类放公共属性与方法，三种菜单继承它并各自重写 `exec`
