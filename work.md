# 工作日志（work.md）

> 按规则记录所有落盘修改：时间 --- 发现什么问题 --- 使用什么方式解决 --- 修改了哪些文件。每次修改附撤回方式。

## 2026-08-04 —— 初始化：搭建面食派 JS 手写题练习脚手架

**发现的问题**：`E:\dev\resume` 为空目录；用户想基于 [面食派 · JS 手写代码](https://www.mianshipai.com/docs/written-exam/JS-writing.html) 的练习来做代码练习与笔记。

**解决方式**：
1. 抓取官网页面（`curl` 保存 HTML），解析出 25 道题目的标题、描述与参考答案（`parse-exercises.js`）
2. 按主题建立 6 个分类目录 + 模板目录，25 个练习各含 `problem.md`（题目）、`solution.js`（TODO 实现）、`test.js`（`node:test` 测试）、`notes.md`（笔记 + 底部参考答案）
3. 批量生成（`generate.js`），随后用参考答案临时填充逐题跑测试验证（`verify.js`），共修复 5 类问题（见下），最终 **21/21 测试全部通过**，`solution.js` 已还原为 TODO 待用户填写

**修改的文件**（均为新增）：
- 根目录：`README.md`（总览 + 进度表）、`work.md`（本文件）
- 分类 README × 6：`01-js-basics/README.md`、`02-this-prototype/README.md`、`03-async/README.md`、`04-functional/README.md`、`05-patterns/README.md`、`06-framework/README.md`
- 练习 × 25（每目录 3-4 个文件）：
  - `01-js-basics/`：`01-deep-clone`、`02-get-type`、`03-array-flatten`、`04-parse-url`、`05-array-unique`
  - `02-this-prototype/`：`01-bind`、`02-call-apply`、`03-class-inheritance`
  - `03-async/`：`01-debounce`、`02-throttle`、`03-traffic-light`、`04-promise`、`05-promise-all`、`06-promise-race`、`07-promise-allsettled`、`08-lazy-man`
  - `04-functional/`：`01-curry`、`02-compose`
  - `05-patterns/`：`01-event-bus`、`02-lru-cache`
  - `06-framework/`：`01-vue-use-count`、`02-vue-use-request`、`03-react-use-count`、`04-react-use-request`、`05-vnode`
- 模板：`template/`（`problem.md`、`solution.js`、`test.js`、`notes.md`）

**测试验证中修复的 5 类问题**：
1. `mock.timers.enable` 不支持 `clearTimeout`（mock `setTimeout` 时自动配套）→ debounce 测试改 `{ apis: ['setTimeout'] }`
2. throttle 依赖真实时间戳（`Date.now`），与 mock 时间线不同步 → throttle 测试改用真实 `setTimeout` 等待
3. `flatten` 的 strict 语义：strict 模式下非数组元素全部丢弃 → 修正测试断言为 `[]` 与 `[2, [3]]`
4. `MyPromise.all/allSettled` 空数组时永不 resolve（原网页参考答案缺陷）→ 验证实现补 `forEach` 后检查，并在 notes.md/problem.md 标注缺陷
5. class-inheritance 测试环境无 DOM → 测试文件顶部 mock `document`

**撤回方式**：整个脚手架为新增文件，未改动任何既有内容。如需撤回：
- 删除全部生成内容：`Remove-Item E:\dev\resume\01-js-basics, E:\dev\resume\02-this-prototype, E:\dev\resume\03-async, E:\dev\resume\04-functional, E:\dev\resume\05-patterns, E:\dev\resume\06-framework, E:\dev\resume\template, E:\dev\resume\README.md, E:\dev\resume\work.md -Recurse -Force`
- 或先 `git init` 提交当前状态，后续用 `git reset --hard` / `git revert` 回滚

## 使用提示

- 完成一道题：在 `solution.js` 写实现 → 该目录下运行 `node --test` 验证 → 通过后把根 `README.md` 进度表 ☐ 改为 ☑
- 参考答案在 `notes.md` 底部（标注"写完再对照"），并有原网页答案的缺陷点评
