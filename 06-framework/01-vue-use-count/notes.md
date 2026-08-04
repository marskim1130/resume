# Vue3 useCount · 笔记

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



## 参考答案（写完再对照！）

> 以下内容来自原网页，先独立完成，再对照改进。

### 题目示例

```js
const { count } = useCount() // count 初始值是 0 ，每一秒 count 加 1
```

### 参考答案

```js
import { ref, onMounted, onUnmounted } from 'vue'

export function useCount() {
  const count = ref(0)
  let timer = null

  // 开始计数
  const startCount = () => {
    timer = setInterval(() => {
      count.value++
    }, 1000)
  }

  // 组件挂载时开始计数
  onMounted(() => {
    startCount()
  })

  // 组件卸载时清除定时器
  onUnmounted(() => {
    if (timer) {
      clearInterval(timer)
    }
  })

  return {
    count,
  }
}
```

> 📌 点评：组合式函数的关键：生命周期钩子只能在组件 setup 中调用，所以 useCount 里的 onMounted/onUnmounted 依赖调用它的组件上下文。定时器必须随组件卸载而清理。
