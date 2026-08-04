# 手写 Promise.allSettled · 笔记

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
static allSettled(promises) {
  return new Promise((resolve, reject) => {
    const res = []
    let count = 0
    const addData = (status, value, i) => {
      res[i] = {
          status,
          value
      }
      count++
      if (count === promises.length) {
          resolve(res)
      }
    }
    promises.forEach((promise, i) => {
      if (promise instanceof MyPromise) {
        promise.then(res => {
          addData('fulfilled', res, i)
        }, err => {
          addData('rejected', err, i)
        })
      } else {
        addData('fulfilled', promise, i)
      }
    })
  })
}
```

> 📌 点评：allSettled 与 all 的区别核心：reject 分支也调用 addData 而非 reject，因此永远不会 reject（原参考答案的 reject 形参未使用）。**缺陷：同 all，空数组时 addData 永不触发导致永久挂起**——需在 forEach 之后补 `if (count === promises.length) resolve(res)`。
