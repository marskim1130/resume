# React useCount

> 来源：[面食派 · JS 手写代码](https://www.mianshipai.com/docs/written-exam/JS-writing.html)

## 题目

用 React Hook 实现 `useTimer`：

```js
// count 从 0 计数，每一秒 +1（可使用 setInterval）
const { count } = useTimer()
```

## 要求

- 在 `solution.js` 中完成 `useTimer` 的实现（导入 react 的 useState/useEffect）
- 组件卸载时清除定时器
- 本练习为纯代码演示，无需运行测试

## 提示

- `useEffect` 的清理函数（return 一个函数）会在卸载时执行，在那里 `clearInterval`
