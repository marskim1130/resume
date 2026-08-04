# Vue3 useCount

> 来源：[面食派 · JS 手写代码](https://www.mianshipai.com/docs/written-exam/JS-writing.html)

## 题目

用 Vue3 Composable（组合式函数）实现 `useCount`：

```js
const { count } = useCount() // count 初始值是 0，每一秒 count 加 1
```

## 要求

- 在 `solution.js` 中完成 `useCount` 的实现（导入 `vue` 的 ref/onMounted/onUnmounted）
- 组件挂载时开始计数，卸载时清除定时器
- 本练习为纯代码演示，无需运行测试（未配置 Vue 构建环境）

## 提示

- `setInterval` 每秒 `count.value++`
- 定时器在 `onUnmounted` 中 `clearInterval`，防止内存泄漏
