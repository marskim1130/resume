# 手写 compose 函数 · 笔记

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

### 基础实现（reduce）

```js
function compose(...fns) {
  if (fns.length === 0) return (arg) => arg
  if (fns.length === 1) return fns[0]

  return fns.reduce(
    (a, b) =>
      (...args) =>
        a(b(...args))
  )
}

// 使用示例
const add1 = (x) => x + 1
const multiply2 = (x) => x * 2
const addThenMultiply = compose(multiply2, add1)
console.log(addThenMultiply(5)) // (5 + 1) * 2 = 12
```

### 支持异步函数的实现

```js
async function composeAsync(...fns) {
  if (fns.length === 0) return (arg) => arg
  if (fns.length === 1) return fns[0]

  return fns.reduce((a, b) => async (...args) => {
    const result = await b(...args)
    return a(result)
  })
}

// 使用示例
const asyncAdd = async (x) => {
  await new Promise((resolve) => setTimeout(resolve, 1000))
  return x + 1
}
const asyncMultiply = async (x) => {
  await new Promise((resolve) => setTimeout(resolve, 1000))
  return x * 2
}

const asyncOperation = composeAsync(asyncMultiply, asyncAdd)
asyncOperation(5).then((result) => console.log(result)) // 12 (after 2 seconds)
```

### 从左到右执行的 pipe 实现

```js
function pipe(...fns) {
  if (fns.length === 0) return (arg) => arg
  if (fns.length === 1) return fns[0]

  return fns.reduce(
    (a, b) =>
      (...args) =>
        b(a(...args))
  )
}

// 使用示例
const addOne = (x) => x + 1
const multiplyTwo = (x) => x * 2
const addThenMultiplyPipe = pipe(addOne, multiplyTwo)
console.log(addThenMultiplyPipe(5)) // (5 + 1) * 2 = 12
```

### 带错误处理的实现

```js
function composeWithError(...fns) {
  if (fns.length === 0) return (arg) => arg
  if (fns.length === 1) return fns[0]

  return fns.reduce((a, b) => (...args) => {
    try {
      const result = b(...args)
      return a(result)
    } catch (error) {
      console.error('Error in compose:', error)
      throw error
    }
  })
}

// 使用示例
const divide = (x) => {
  if (x === 0) throw new Error('Cannot divide by zero')
  return 10 / x
}
const square = (x) => x * x

const divideAndSquare = composeWithError(square, divide)
console.log(divideAndSquare(2)) // (10 / 2)² = 25
try {
  divideAndSquare(0) // 抛出错误
} catch (e) {
  console.log('Caught error:', e.message)
}
```

### 场景：数据转换管道

```js
const toLowerCase = (str) => str.toLowerCase()
const removeSpaces = (str) => str.replace(/\s/g, '')
const addPrefix = (str) => \`prefix_${str}\`

const processString = compose(addPrefix, removeSpaces, toLowerCase)
console.log(processString('Hello World')) // 'prefix_helloworld'
```

### 场景：数学计算

```js
const double = (x) => x * 2
const addTen = (x) => x + 10
const square = (x) => x * x

const calculate = compose(square, addTen, double)
console.log(calculate(5)) // (5 * 2 + 10)² = 400
```

### 场景：数据处理链

```js
const filterEven = (arr) => arr.filter((x) => x % 2 === 0)
const multiplyAll = (arr) => arr.map((x) => x * 2)
const sum = (arr) => arr.reduce((a, b) => a + b, 0)

const processNumbers = compose(sum, multiplyAll, filterEven)
console.log(processNumbers([1, 2, 3, 4, 5, 6])) // 2*2 + 4*2 + 6*2 = 24
```

> 📌 点评：compose 是函数式编程核心工具：reduce 折叠 + 右结合（a(b(...))）。异步版需 await b(...args) 再传给 a。注意保持纯函数、类型匹配，错误处理可用 try/catch 包裹。
