# 手写 getType 函数

> 来源：[面食派 · JS 手写代码](https://www.mianshipai.com/docs/written-exam/JS-writing.html)

## 题目

实现 `getType(data)`，返回变量的详细类型，要求：

- 能区分 `null`、`undefined`、`array`、`object`、`function`、`number`、`string`、`boolean`、`date`、`regexp`、`map`、`set`、`symbol`、`bigint` 等
- 返回小写字符串（如 `'array'`、`'null'`）

## 要求

- 在 `solution.js` 中完成实现，运行 `node --test` 验证

## 提示

- 核心是 `Object.prototype.toString.call(data)`，返回 `"[object Type]"`
- 截取第 8 位到倒数第 1 位得到类型名，再转小写
