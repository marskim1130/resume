# 手写 Promise.allSettled

> 来源：[面食派 · JS 手写代码](https://www.mianshipai.com/docs/written-exam/JS-writing.html)

## 题目

为 `MyPromise` 实现静态方法 `allSettled(promises)`：

- 等待所有 promise 都 settle（无论成功失败）
- 返回 `[{ status: 'fulfilled', value }, { status: 'rejected', value }]` 数组
- 不短路：单个失败不影响其他

## 要求

- 在 `solution.js` 中为 `MyPromise` 添加 `static allSettled`，运行 `node --test` 验证

## 提示

- 与 all 类似用计数器，但 reject 也计入完成
- 注意空数组边界：\`allSettled([])\` 应直接 resolve \`[]\`

## 延伸阅读

- 看了就会，手写Promise原理，最通俗易懂的版本！！！
