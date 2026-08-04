# 手写 call 和 apply · 笔记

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

## 延伸阅读

- JavaScript深入之call和apply的模拟实现

## 参考答案（写完再对照！）

> 以下内容来自原网页，先独立完成，再对照改进。

### 参考答案（原文为 call2 与对原生 apply 的覆写，练习时以 apply2 为准）

```js
Function.prototype.call2 = function (context) {
  var context = context || window
  context.fn = this

  var args = []
  for (var i = 1, len = arguments.length; i < len; i++) {
    args.push('arguments[' + i + ']')
  }

  var result = eval('context.fn(' + args + ')')

  delete context.fn
  return result
}

Function.prototype.apply = function (context, arr) {
  var context = Object(context) || window
  context.fn = this

  var result
  if (!arr) {
    result = context.fn()
  } else {
    var args = []
    for (var i = 0, len = arr.length; i < len; i++) {
      args.push('arr[' + i + ']')
    }
    result = eval('context.fn(' + args + ')')
  }

  delete context.fn
  return result
}
```

> 📌 点评：原参考答案用 eval 拼接参数调用并覆写了原生 apply，仅作思路参考。更稳妥的做法是用 Symbol 临时属性 + 展开运算符，避免 eval 与覆盖原生方法。
