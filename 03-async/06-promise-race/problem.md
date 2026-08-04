# 手写 Promise.race

> 来源：[面食派 · JS 手写代码](https://www.mianshipai.com/docs/written-exam/JS-writing.html)

## 题目

为 `MyPromise` 实现静态方法 `race(promises)`：

- 返回一个 Promise，以**最先 settle**（resolve 或 reject）的结果为准
- 数组中的普通值会立即胜出

## 要求

- 在 `solution.js` 中为 `MyPromise` 添加 `static race`，运行 `node --test` 验证

## 提示

- 遍历数组，对每个 promise 调用 then，谁先 settle 就 resolve/reject

## 延伸阅读

- 看了就会，手写Promise原理，最通俗易懂的版本！！！
