# Vue3 useRequest · 笔记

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
const { loading, data, error } = useRequest(url) // 可只考虑 get 请求
```

### 参考答案

```js
import { ref } from 'vue'

export function useRequest(url) {
  const data = ref(null)
  const loading = ref(false)
  const error = ref(null)

  const fetchData = async () => {
    loading.value = true
    error.value = null

    try {
      const response = await fetch(url)
      if (!response.ok) {
        throw new Error(\`HTTP error! status: ${response.status}\`)
      }
      data.value = await response.json()
    } catch (e) {
      error.value = e
    } finally {
      loading.value = false
    }
  }

  // 立即执行请求
  fetchData()

  return {
    data,
    loading,
    error,
  }
}
```

> 📌 点评：封装异步请求状态是组合式函数最典型的应用。进阶可加：手动触发（run 方法）、取消请求（AbortController）、防抖/竞态处理。
