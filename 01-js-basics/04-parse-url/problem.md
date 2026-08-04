# 手写解析 URL 参数为 JS 对象

> 来源：[面食派 · JS 手写代码](https://www.mianshipai.com/docs/written-exam/JS-writing.html)

## 题目

实现 `parseParam(url)`，把 URL 的 query 字符串解析为 JS 对象：

- `key=value` → `{ key: value }`
- 纯数字 value 转为数字（如 `a=123` → `a: 123`）
- 重复的 key 合并为数组（如 `a=1&a=2` → `a: [1, 2]`）
- 无 value 的参数值为 `true`（如 `?flag` → `flag: true`）
- value 需要 `decodeURIComponent` 解码

## 要求

- 在 `solution.js` 中完成实现，运行 `node --test` 验证

## 提示

- 先用正则取出 `?` 后面的部分，再按 `&` 分割

## 延伸阅读

- 解析 URL 参数为对象和字符串模板
