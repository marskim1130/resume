# Vue3 useRequest

> 来源：[面食派 · JS 手写代码](https://www.mianshipai.com/docs/written-exam/JS-writing.html)

## 题目

用 Vue3 Composable 实现 `useRequest`：

```js
const { loading, data, error } = useRequest(url) // 可只考虑 get 请求
```

## 要求

- 在 `solution.js` 中完成 `useRequest` 的实现
- 返回 `loading` / `data` / `error` 三个响应式状态，发起 get 请求
- 本练习为纯代码演示，无需运行测试

## 提示

- 用 `fetch` 请求，`try/catch/finally` 管理状态
- 请求前 `loading = true`，结束后 `loading = false`
