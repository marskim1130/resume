# 手写防抖 Debounce

> 来源：[面食派 · JS 手写代码](https://www.mianshipai.com/docs/written-exam/JS-writing.html)

## 题目

实现 `debounce(func, wait, immediate)`：

- 连续触发时只在最后一次触发后 `wait` 毫秒执行一次
- `immediate` 为 `true` 时，第一次触发立即执行，之后 `wait` 毫秒内的触发不再执行
- 返回的函数需有 `.cancel()` 方法，可取消尚未执行的调用
- 正确保留 `this` 与参数

## 要求

- 在 `solution.js` 中完成实现，运行 `node --test` 验证

## 提示

- 核心：闭包保存 `timeout`，每次触发先 `clearTimeout` 再重设

## 延伸阅读

- JavaScript 专题之跟着 underscore 学防抖
