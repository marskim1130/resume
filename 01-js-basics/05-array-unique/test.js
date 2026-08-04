// 运行：node --test
// 说明：本文件为测试用例，请勿修改。先在 solution.js 中完成实现。

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { unique } = require('./solution');

test('unique: 基础去重', () => {
  assert.deepEqual(unique([1, 2, 1, 3, 2]), [1, 2, 3]);
});

test('unique: 混合类型', () => {
  assert.deepEqual(unique([1, '1', true, 'true']), [1, '1', true, 'true']);
});

test('unique: NaN 只保留一个', () => {
  assert.deepEqual(unique([NaN, NaN, 1]), [NaN, 1]);
});

test('unique: 不修改原数组', () => {
  const arr = [1, 2, 1];
  unique(arr);
  assert.deepEqual(arr, [1, 2, 1]);
});
