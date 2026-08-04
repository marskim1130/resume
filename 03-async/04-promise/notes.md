# 手写 Promise · 笔记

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

## 延伸阅读

- 看了就会，手写Promise原理，最通俗易懂的版本！！！

## 参考答案（写完再对照！）

> 以下内容来自原网页，先独立完成，再对照改进。

### 原网页参考答案（仅状态机，无 then；完整版需自行补全）

```js
class MyPromise {
  // 构造方法
  constructor(executor) {
    // 初始化值
    this.initValue()
    // 初始化this指向
    this.initBind()
    // 执行传进来的函数
    executor(this.resolve, this.reject)
  }

  initBind() {
    // 初始化this
    this.resolve = this.resolve.bind(this)
    this.reject = this.reject.bind(this)
  }

  initValue() {
    // 初始化值
    this.PromiseResult = null // 终值
    this.PromiseState = 'pending' // 状态
  }

  resolve(value) {
    // 如果执行resolve，状态变为fulfilled
    this.PromiseState = 'fulfilled'
    // 终值为传进来的值
    this.PromiseResult = value
  }

  reject(reason) {
    // 如果执行reject，状态变为rejected
    this.PromiseState = 'rejected'
    // 终值为传进来的reason
    this.PromiseResult = reason
  }
}
```

> 📌 点评：原网页参考答案只覆盖了状态初始化和 resolve/reject 赋值，缺少 then/catch 与异步队列，作为面试题远不够。建议参照 Promise/A+ 规范补全：回调队列、链式返回、值透传、thenable 展平。
