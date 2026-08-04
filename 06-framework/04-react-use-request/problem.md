# React useRequest

> 来源：[面食派 · JS 手写代码](https://www.mianshipai.com/docs/written-exam/JS-writing.html)

## 题目

用 React Hook 实现 `useRequest`：

```js
const { loading, data, error } = useRequest(url) // 可只考虑 get 请求
```

## 要求

- 在 `solution.js` 中完成 `useRequest` 的实现
- 返回 `loading` / `data` / `error`，发起 get 请求
- `url` 变化时重新请求
- 本练习为纯代码演示，无需运行测试

## 提示

- `useEffect` 依赖数组写 `[url]`，url 变化会重新执行
- 注意竞态：异步返回时组件可能已卸载或 url 已变化，可用取消标记
