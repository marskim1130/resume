# 手写 LazyMan 实现 sleep 机制

> 来源：[面食派 · JS 手写代码](https://www.mianshipai.com/docs/written-exam/JS-writing.html)

## 题目

实现 `LazyMan`，支持链式调用：

```js
LazyMan('Tony').eat('breakfast').sleep(3).eat('lunch').sleep(1).eat('dinner')
```

输出：
```
Hi I am Tony
I am eating breakfast
等待3秒...
I am eating lunch
等待1秒...
I am eating dinner
```

## 要求

- 在 `solution.js` 中实现 `LazyMan` 类与工厂函数 `createLazyMan`，运行 `node --test` 验证
- 测试会 mock `console.log` 验证输出顺序

## 提示

- 核心是**任务队列**：每个方法往队列 push 一个返回 Promise 的任务
- 用 `setTimeout(..., 0)` 保证所有链式调用入队后再启动执行
- `runTasks` 用 `async/await` 依次执行任务
