// 运行：node --test
// 说明：本文件为测试用例，请勿修改。先在 solution.js 中完成实现。

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { getType } = require('./solution');

test('getType: 基础类型', () => {
  assert.equal(getType(null), 'null');
  assert.equal(getType(undefined), 'undefined');
  assert.equal(getType(1), 'number');
  assert.equal(getType('a'), 'string');
  assert.equal(getType(true), 'boolean');
});

test('getType: 引用类型', () => {
  assert.equal(getType([]), 'array');
  assert.equal(getType({}), 'object');
  assert.equal(getType(() => {}), 'function');
  assert.equal(getType(new Date()), 'date');
  assert.equal(getType(/x/), 'regexp');
  assert.equal(getType(new Map()), 'map');
  assert.equal(getType(new Set()), 'set');
  assert.equal(getType(Symbol('s')), 'symbol');
  assert.equal(getType(10n), 'bigint');
});
