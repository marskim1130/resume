# 手写 Promise.all

> 来源：[面食派 · JS 手写代码](https://www.mianshipai.com/docs/written-exam/JS-writing.html)

## 题目

为 `MyPromise` 实现静态方法 `all(promises)`：

- 接收可迭代对象（数组），全部成功时按原顺序 resolve 结果数组
- 任意一个 reject 则整体 reject（短路）
- 数组中的普通值直接作为结果

## 要求

- 在 `solution.js` 中为 `MyPromise` 添加 `static all`，运行 `node --test` 验证
- `all` 应基于上一题的 `then` 实现

## 提示

- 用计数器 `count` 判断是否全部完成；结果按下标写入以保持顺序
- 注意空数组边界：`all([])` 应直接 resolve `[]`，不要在 `addData` 里才检查完成条件

## 延伸阅读

- 看了就会，手写Promise原理，最通俗易懂的版本！！！
