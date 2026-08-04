// 运行：node --test
// 说明：本文件为测试用例，请勿修改。先在 solution.js 中完成实现。

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { flatten } = require('./solution');

test('flatten: 默认全部拍平', () => {
  assert.deepEqual(flatten([1, [2, [3, [4]]]]), [1, 2, 3, 4]);
});

test('flatten: 只拍平一层', () => {
  assert.deepEqual(flatten([1, [2, [3]]], true), [1, 2, [3]]);
});

test('flatten: strict 模式跳过非数组元素', () => {
  assert.deepEqual(flatten([1, [2, 3], 4], false, true), []);
  assert.deepEqual(flatten([1, [2, [3]], 4], true, true), [2, [3]]);
});
