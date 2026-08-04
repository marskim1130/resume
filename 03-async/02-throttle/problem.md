# 手写截流 Throttle

> 来源：[面食派 · JS 手写代码](https://www.mianshipai.com/docs/written-exam/JS-writing.html)

## 题目

实现 `throttle(func, wait, options)`：

- 每 `wait` 毫秒最多执行一次（节流）
- `options.leading === false` 时首次触发不立即执行
- `options.trailing !== false` 时，等待期内的最后一次触发在结束后补执行
- 返回的函数需有 `.cancel()` 方法

## 要求

- 在 `solution.js` 中完成实现，运行 `node --test` 验证

## 提示

- 用 `previous` 记录上次执行时间，`remaining = wait - (now - previous)`
- 剩余时间 ≤ 0 立即执行；否则设定时器到 `remaining` 后执行（trailing）

## 延伸阅读

- JavaScript专题之跟着 underscore 学节流
