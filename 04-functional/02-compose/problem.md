# 手写 compose 函数

> 来源：[面食派 · JS 手写代码](https://www.mianshipai.com/docs/written-exam/JS-writing.html)

## 题目

实现 `compose(...fns)` 函数组合（从右到左执行）：

- `compose(f, g)(x) === f(g(x))`
- 空参时返回恒等函数 `(arg) => arg`
- 单函数时直接返回该函数
- （进阶）实现 `pipe`（从左到右）、支持异步的 `composeAsync`

## 要求

- 在 `solution.js` 中实现 `compose`（及可选的 pipe），运行 `node --test` 验证

## 提示

- 用 `reduce` 把多个函数折叠成一个：
  `fns.reduce((a, b) => (...args) => a(b(...args)))`
