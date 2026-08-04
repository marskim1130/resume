# 手写 call 和 apply

> 来源：[面食派 · JS 手写代码](https://www.mianshipai.com/docs/written-exam/JS-writing.html)

## 题目

实现 `Function.prototype.call2` 和 `Function.prototype.apply2`，要求：

- `call2` 逐个传参，`apply2` 以数组传参
- 正确绑定 `this`，返回函数执行结果
- context 为 `null`/`undefined` 时指向全局对象

## 要求

- 在 `solution.js` 中完成实现，运行 `node --test` 验证

## 提示

- 思路：把函数临时挂到 context 上调用，用完删除
- 建议用 `Symbol` 作为临时属性名，避免污染或与已有属性冲突

## 延伸阅读

- JavaScript深入之call和apply的模拟实现
