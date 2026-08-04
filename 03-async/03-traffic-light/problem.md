# 手写红绿灯

> 来源：[面食派 · JS 手写代码](https://www.mianshipai.com/docs/written-exam/JS-writing.html)

## 题目

模拟红绿灯变化：红灯 1 秒、绿灯 1 秒、黄灯 1 秒，循环执行。

## 要求

- 在 `solution.js` 中实现 `red` / `green` / `yellow` / `light` / `start`
- `light(cb, wait)` 在 `wait` 毫秒后调用 `cb`
- `start()` 用 Promise 链依次执行红→绿→黄，然后循环
- 运行 `node --test` 验证（测试只验证 `light`，`start` 为无限循环不自动运行）

## 提示

- `light` 返回 Promise，在 `setTimeout` 回调中 `cb()` 后 `resolve`
