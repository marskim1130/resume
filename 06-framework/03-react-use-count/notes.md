# React useCount · 笔记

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
// count 从 0 计数，每一秒 +1 （可使用 setInterval）
const { count } = useTimer()
```

### 参考答案

```js
import { useState, useEffect } from 'react'

function useTimer() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => prev + 1)
    }, 1000)

    // 清理函数，组件卸载时清除定时器
    return () => clearInterval(timer)
  }, [])

  return { count }
}

export default useTimer
```

> 📌 点评：useEffect 返回清理函数是 React 处理副作用的标准姿势。注意 setCount 用函数式更新 (prev) => prev + 1 避免闭包过期问题。
