# 手写数组拍平 Array Flatten

> 来源：[面食派 · JS 手写代码](https://www.mianshipai.com/docs/written-exam/JS-writing.html)

## 题目

实现 `flatten(input, shallow, strict, output)`，将嵌套数组拍平：

- `shallow` 为 `true` 时只拍平一层
- `strict` 为 `true` 时跳过数组中的非数组元素（仅保留数组元素拍平后的结果）
- 不修改原数组

## 要求

- 在 `solution.js` 中完成实现，运行 `node --test` 验证

## 提示

- 遍历数组，遇到数组元素再递归（或展开一层）
- `output` 参数用于递归时复用结果数组

## 延伸阅读

- JavaScript专题之数组扁平化
