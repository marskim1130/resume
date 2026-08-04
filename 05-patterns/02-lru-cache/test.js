// 运行：node --test
// 说明：本文件为测试用例，请勿修改。先在 solution.js 中完成实现。

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { LRUCache } = require('./solution');

test('LRU: 基础读写', () => {
  const cache = new LRUCache(2);
  cache.put(1, 1);
  cache.put(2, 2);
  assert.equal(cache.get(1), 1);
});

test('LRU: 超出容量淘汰最久未使用', () => {
  const cache = new LRUCache(2);
  cache.put(1, 1);
  cache.put(2, 2);
  cache.get(1); // 1 变为最近使用
  cache.put(3, 3); // 淘汰 2
  assert.equal(cache.get(2), -1);
  assert.equal(cache.get(1), 1);
  assert.equal(cache.get(3), 3);
});

test('LRU: 更新已有 key 不增加占用', () => {
  const cache = new LRUCache(2);
  cache.put(1, 1);
  cache.put(2, 2);
  cache.put(1, 100); // 更新
  cache.put(3, 3); // 淘汰 2
  assert.equal(cache.get(1), 100);
  assert.equal(cache.get(2), -1);
});

test('LRU: 未命中返回 -1', () => {
  const cache = new LRUCache(1);
  assert.equal(cache.get('nope'), -1);
});
