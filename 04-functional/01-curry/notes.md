# 手写 curry 函数 · 笔记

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

### 基础版本

```js
function curry(fn) {
  return function curried(...args) {
    // 如果传入的参数个数大于等于原函数的参数个数，直接执行
    if (args.length >= fn.length) {
      return fn.apply(this, args)
    }
    // 否则返回一个新函数，等待接收剩余参数
    return function (...args2) {
      return curried.apply(this, args.concat(args2))
    }
  }
}

// 使用示例
function add(a, b, c) {
  return a + b + c
}

const curriedAdd = curry(add)
console.log(curriedAdd(1)(2)(3)) // 6
console.log(curriedAdd(1, 2)(3)) // 6
console.log(curriedAdd(1)(2, 3)) // 6
```

### 支持占位符的进阶版本

```js
function curry(fn, placeholder = '_') {
  const length = fn.length

  return function curried(...args) {
    // 检查是否所有参数都已经填充（不包含占位符）
    const checkFilled = (args) => {
      // 统计非占位符的参数个数
      const filledArgsCount = args.filter((arg) => arg !== placeholder).length
      return filledArgsCount >= length
    }

    // 合并新旧参数，处理占位符
    const mergeArgs = (existingArgs, newArgs) => {
      const result = [...existingArgs]
      let newArgsIndex = 0

      // 遍历现有参数，将占位符替换为新参数
      for (let i = 0; i < result.length && newArgsIndex < newArgs.length; i++) {
        if (result[i] === placeholder) {
          result[i] = newArgs[newArgsIndex++]
        }
      }

      // 将剩余的新参数添加到结果中
      return result.concat(newArgs.slice(newArgsIndex))
    }

    const mergedArgs = mergeArgs(args, [])

    // 如果参数已经足够，执行原函数
    if (checkFilled(mergedArgs)) {
      // 过滤掉占位符
      const finalArgs = mergedArgs.slice(0, length).filter((arg) => arg !== placeholder)
      return fn.apply(this, finalArgs)
    }

    // 否则继续返回柯里化函数
    return function (...nextArgs) {
      return curried.apply(this, mergeArgs(mergedArgs, nextArgs))
    }
  }
}

// 使用示例
const add = (a, b, c) => a + b + c
const curriedAdd = curry(add)
const _ = '_' // 占位符

console.log(curriedAdd(1)(2)(3)) // 6
console.log(curriedAdd(1, 2)(3)) // 6
console.log(curriedAdd(1)(_, 3)(2)) // 6
console.log(curriedAdd(_, 2)(1)(3)) // 6
console.log(curriedAdd(_, _, 3)(1)(2)) // 6
```

### ES6 简化版本

```js
const curry = (fn, arity = fn.length) => {
  const curried = (...args) => (args.length >= arity ? fn(...args) : (...more) => curried(...args, ...more))
  return curried
}

// 使用示例
const sum = (a, b, c) => a + b + c
const curriedSum = curry(sum)

console.log(curriedSum(1)(2)(3)) // 6
console.log(curriedSum(1, 2)(3)) // 6
console.log(curriedSum(1)(2, 3)) // 6
```

> 📌 点评：基础版靠 args.length >= fn.length 判断；占位符版需 mergeArgs 把新参数填进占位符位置，再过滤占位符执行。ES6 简化版用默认 arity = fn.length 更简洁。
