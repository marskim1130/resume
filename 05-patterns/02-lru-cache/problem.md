# 手写 LRU 缓存

> 来源：[面食派 · JS 手写代码](https://www.mianshipai.com/docs/written-exam/JS-writing.html)

## 题目

实现一个 LRU（Least Recently Used）缓存 `LRUCache`：

- `get(key)`：命中返回 value 并标记为最近使用；未命中返回 `-1`
- `put(key, value)`：写入缓存；已存在则更新并标记最近使用；超出容量时淘汰**最久未使用**的
- 要求 `get` / `put` 都是 `O(1)`

## 要求

- 在 `solution.js` 中实现 `LRUCache`，运行 `node --test` 验证

## 提示

- 方案一：利用 `Map` 保持插入顺序——get 时 delete 再 set 移到末尾，超出容量删第一个
- 方案二（进阶）：哈希表 + 双向链表，头尾哨兵节点
