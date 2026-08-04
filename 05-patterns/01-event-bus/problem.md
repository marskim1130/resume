# 手写 EventBus 自定义事件

> 来源：[面食派 · JS 手写代码](https://www.mianshipai.com/docs/written-exam/JS-writing.html)

## 题目

实现一个 `EventBus` 类，提供：

- `$on(name, callback)`：订阅事件，返回订阅 id
- `$emit(name, ...args)`：触发事件，把 args 传给所有回调
- `$off(name, id)`：取消指定订阅；该事件无订阅时删除事件
- `$once(name, callback)`：只触发一次的订阅

## 要求

- 在 `solution.js` 中实现 `EventBus`，运行 `node --test` 验证

## 提示

- 用对象存储：`{ [事件名]: { [订阅id]: callback } }`
- `$once` 的订阅在触发后自动删除（可用特殊 id 前缀标记）

## 延伸阅读

- 面试官：请手写一个EventBus，让我看看你的代码能力！
