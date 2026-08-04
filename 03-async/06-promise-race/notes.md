# 手写 Promise.race · 笔记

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

### 参考答案（MyPromise 类内静态方法片段）

```js
static race(promises) {
  return new MyPromise((resolve, reject) => {
    promises.forEach(promise => {
      if (promise instanceof MyPromise) {
          promise.then(res => {
              resolve(res)
          }, err => {
              reject(err)
          })
      } else {
          resolve(promise)
      }
    })
  })
}
```

> 📌 点评：race 语义是"竞速"：第一个 settle（无论成功失败）决定结果。注意原参考答案对非 MyPromise 的普通值直接 resolve(promise)，这在有多个普通值时第一个普通值胜出，符合直觉。
