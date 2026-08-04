# 手写 LazyMan 实现 sleep 机制 · 笔记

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
LazyMan('Tony').eat('breakfast').sleep(3).eat('lunch').sleep(1).eat('dinner')
// 输出:
// Hi I am Tony
// I am eating breakfast
// 等待3秒...
// I am eating lunch
// 等待1秒...
// I am eating dinner
```

### 参考答案

```js
class LazyMan {
  constructor(name) {
    this.name = name
    this.tasks = [] // 任务队列

    // 初始任务
    this.tasks.push(() => {
      console.log(\`Hi I am ${name}\`)
      return Promise.resolve()
    })

    // 使用 setTimeout 确保所有任务入队后再执行
    setTimeout(() => {
      this.runTasks()
    }, 0)
  }

  // 执行任务队列
  async runTasks() {
    for (const task of this.tasks) {
      await task()
    }
  }

  eat(food) {
    this.tasks.push(() => {
      console.log(\`I am eating ${food}\`)
      return Promise.resolve()
    })
    return this
  }

  sleep(seconds) {
    this.tasks.push(() => {
      console.log(\`等待${seconds}秒...\`)
      return new Promise((resolve) => {
        setTimeout(resolve, seconds * 1000)
      })
    })
    return this
  }
}

// 工厂函数，方便调用
function createLazyMan(name) {
  return new LazyMan(name)
}
```

> 📌 点评：LazyMan 是任务队列模式的经典题。注意：参考答案用 setTimeout(0) 延迟启动，让所有链式调用先入队；工厂函数 createLazyMan 便于直接调用（原题示例直接用了 LazyMan(...)）。
