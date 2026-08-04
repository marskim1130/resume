# 手写数组去重

> 来源：[面食派 · JS 手写代码](https://www.mianshipai.com/docs/written-exam/JS-writing.html)

## 题目

实现 `unique(arr)` 数组去重：

- 返回去重后的新数组，不修改原数组
- 保持元素首次出现的顺序
- 正确处理 `NaN`（`NaN` 与自身不等，但去重时只保留一个）

## 要求

- 在 `solution.js` 中完成实现，运行 `node --test` 验证

## 提示

- 一行方案：`[...new Set(arr)]` 即可满足上述要求
- 进阶：对比双重循环、`indexOf`、`filter`、`Set`、`Map` 等方案的差异

## 延伸阅读

- JavaScript 专题之数组去重
