# 手写 bind

> 来源：[面食派 · JS 手写代码](https://www.mianshipai.com/docs/written-exam/JS-writing.html)

## 题目

实现 `Function.prototype.bind2`（不直接调用原生 bind），要求：

- 绑定 `this` 指向，返回新函数
- 支持预设参数（柯里化）：`fn.bind2(ctx, 1)(2)` 等价 `fn(1, 2)`
- 支持作为构造函数使用（`new` 调用时 `this` 指向实例，忽略绑定的 context）

## 要求

- 在 `solution.js` 中完成实现，运行 `node --test` 验证

## 提示

- 借助中间空函数 `fNOP` 实现原型链透传（`fBound.prototype = new fNOP()`）
- 用 `this instanceof fNOP` 判断是否被 new 调用

## 延伸阅读

- JavaScript深入之bind的模拟实现
