# 手写 curry 函数

> 来源：[面食派 · JS 手写代码](https://www.mianshipai.com/docs/written-exam/JS-writing.html)

## 题目

实现 `curry(fn)`，支持函数柯里化：

- `curriedAdd(1)(2)(3) === 6`（逐个传参）
- `curriedAdd(1, 2)(3) === 6`（分批传参）
- （进阶）支持占位符：`curriedAdd(1, _, 3)(2) === 6`

## 要求

- 在 `solution.js` 中实现 `curry`，运行 `node --test` 验证

## 提示

- 依据 `fn.length`（形参个数）判断参数是否攒够
- 参数不够时返回新函数，把新旧参数 concat 后递归
