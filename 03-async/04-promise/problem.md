# 手写 Promise

> 来源：[面食派 · JS 手写代码](https://www.mianshipai.com/docs/written-exam/JS-writing.html)

## 题目

实现一个 `MyPromise` 类，至少满足：

- `new MyPromise(executor)`，executor 立即执行，接收 `resolve` / `reject`
- 状态机：`pending` → `fulfilled` / `rejected`，状态不可逆
- `then(onFulfilled, onRejected)` 支持链式调用，返回新的 Promise
- `catch` 方法
- 支持异步 resolve（executor 里 `setTimeout` 后才调用 resolve）
- （进阶）支持 then 回调返回 Promise 的透传

## 要求

- 在 `solution.js` 中完成实现，运行 `node --test` 验证
- 注意：原网页参考答案只实现了状态管理，没有 `then`，**测试要求补全 `then` 链式**

## 提示

- 状态用 `PromiseState`，终值用 `PromiseResult`
- `then` 的回调需要存入队列，`resolve/reject` 时依次取出执行
- `this` 绑定：executor 里的 resolve/reject 需先 bind 或箭头函数持有

## 延伸阅读

- 看了就会，手写Promise原理，最通俗易懂的版本！！！
