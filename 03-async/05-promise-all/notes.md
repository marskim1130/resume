# 手写 Promise.all · 笔记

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
static all(promises) {
  const result = []
  let count = 0
  return new MyPromise((resolve, reject) => {
    const addData = (index, value) => {
        result[index] = value
        count++
        if (count === promises.length) resolve(result)
    }
    promises.forEach((promise, index) => {
        if (promise instanceof MyPromise) {
            promise.then(res => {
                addData(index, res)
            }, err => reject(err))
        } else {
            addData(index, promise)
        }
    })
  })
}
```

> 📌 点评：注意原参考答案用 result[index] = value 保持顺序，用 count 计数判断完成；reject 分支直接 reject(err) 实现短路。普通值也走 addData 视为已成功。**缺陷：`count === promises.length` 只在 addData 内检查，空数组时 addData 永不触发，all 会永久挂起**——需在 forEach 之后补一次 `if (count === promises.length) resolve(result)`，否则过不了空数组测试。
