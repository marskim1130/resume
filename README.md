# JS 手写题练习

基于 [面食派 · JS 手写代码](https://www.mianshipai.com/docs/written-exam/JS-writing.html) 的 25 道前端手写题练习，用于巩固 JavaScript 核心能力。

## 使用方式

1. 打开任意练习目录，先读 `problem.md` 了解题目
2. 在 `solution.js` 中独立完成实现
3. 运行 `node --test`（在该练习目录下）验证是否通过
4. 通过后在 `notes.md` 中记录思路、复杂度与坑点，最后对照底部的参考答案
5. 完成一道题，就把 README 进度表里的 ☐ 改为 ☑

## 目录结构

| 目录 | 内容 | 题数 |
|------|------|------|
| `01-js-basics/` | JS 基础：深拷贝、getType、数组拍平、URL 解析、去重 | 5 |
| `02-this-prototype/` | this 与原型链：bind、call/apply、class 继承 | 3 |
| `03-async/` | 异步编程：防抖、节流、红绿灯、Promise 系列、LazyMan | 8 |
| `04-functional/` | 函数式编程：curry、compose | 2 |
| `05-patterns/` | 设计模式与数据结构：EventBus、LRU | 2 |
| `06-framework/` | 框架相关：Vue/React hooks、VNode | 5 |
| `template/` | 练习目录模板（新增练习可复制） | - |

每个练习目录包含：

- `problem.md` — 题目描述与提示（不含答案）
- `solution.js` — 待你完成的实现（函数签名 + TODO）
- `test.js` — 测试用例（`node --test` 运行；框架练习无测试）
- `notes.md` — 笔记：思路 / 复杂度 / 坑点 / 延伸阅读 / 参考答案（写完再对照）

## 进度追踪

| # | 题目 | 分类 | 状态 |
|---|------|------|------|
| 01 | [手写深拷贝](01-js-basics/01-deep-clone/problem.md) | JS 基础 | ☐ |
| 02 | [手写 getType 函数](01-js-basics/02-get-type/problem.md) | JS 基础 | ☐ |
| 03 | [手写数组拍平 Array Flatten](01-js-basics/03-array-flatten/problem.md) | JS 基础 | ☐ |
| 04 | [手写解析 URL 参数为 JS 对象](01-js-basics/04-parse-url/problem.md) | JS 基础 | ☐ |
| 05 | [手写数组去重](01-js-basics/05-array-unique/problem.md) | JS 基础 | ☐ |
| 06 | [手写 bind](02-this-prototype/01-bind/problem.md) | this 与原型链 | ☐ |
| 07 | [手写 call 和 apply](02-this-prototype/02-call-apply/problem.md) | this 与原型链 | ☐ |
| 08 | [手写 class 继承](02-this-prototype/03-class-inheritance/problem.md) | this 与原型链 | ☐ |
| 09 | [手写防抖 Debounce](03-async/01-debounce/problem.md) | 异步编程 | ☐ |
| 10 | [手写截流 Throttle](03-async/02-throttle/problem.md) | 异步编程 | ☐ |
| 11 | [手写红绿灯](03-async/03-traffic-light/problem.md) | 异步编程 | ☐ |
| 12 | [手写 Promise](03-async/04-promise/problem.md) | 异步编程 | ☐ |
| 13 | [手写 Promise.all](03-async/05-promise-all/problem.md) | 异步编程 | ☐ |
| 14 | [手写 Promise.race](03-async/06-promise-race/problem.md) | 异步编程 | ☐ |
| 15 | [手写 Promise.allSettled](03-async/07-promise-allsettled/problem.md) | 异步编程 | ☐ |
| 16 | [手写 LazyMan 实现 sleep 机制](03-async/08-lazy-man/problem.md) | 异步编程 | ☐ |
| 17 | [手写 curry 函数](04-functional/01-curry/problem.md) | 函数式编程 | ☐ |
| 18 | [手写 compose 函数](04-functional/02-compose/problem.md) | 函数式编程 | ☐ |
| 19 | [手写 EventBus 自定义事件](05-patterns/01-event-bus/problem.md) | 设计模式与数据结构 | ☐ |
| 20 | [手写 LRU 缓存](05-patterns/02-lru-cache/problem.md) | 设计模式与数据结构 | ☐ |
| 21 | [Vue3 useCount](06-framework/01-vue-use-count/problem.md) | 框架相关 | ☐ |
| 22 | [Vue3 useRequest](06-framework/02-vue-use-request/problem.md) | 框架相关 | ☐ |
| 23 | [React useCount](06-framework/03-react-use-count/problem.md) | 框架相关 | ☐ |
| 24 | [React useRequest](06-framework/04-react-use-request/problem.md) | 框架相关 | ☐ |
| 25 | [手写 VNode 对象](06-framework/05-vnode/problem.md) | 框架相关 | ☐ |

## 备注

- 纯 JS 练习用 Node 内置 `node:test`，**无需安装任何依赖**
- 框架练习（Vue/React）为纯代码演示，未配置构建环境，可在自己的项目中实测
- 原网页个别参考答案有瑕疵（如 Promise 缺 then、call/apply 用 eval 并覆盖原生方法），notes.md 中已标注，请以理解原理为准
