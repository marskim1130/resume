# 手写深拷贝

> 来源：[面食派 · JS 手写代码](https://www.mianshipai.com/docs/written-exam/JS-writing.html)

## 题目

实现一个深拷贝函数 `cloneDeep(source)`：

- 支持对象、数组以及任意层级的嵌套结构
- 处理循环引用（例如 `a.self = a`），不能无限递归
- （进阶）考虑用迭代（显式栈）代替递归，避免调用栈溢出

## 要求

- 在 `solution.js` 中完成 `cloneDeep` 的实现
- 运行 `node --test` 验证测试全部通过

## 提示

- 先判断基础类型（非对象）直接返回
- 循环引用可用 `WeakMap` 记录"源对象 → 已拷贝对象"的映射

## 延伸阅读

- 深拷贝的终极探索（99%的人都不知道）
