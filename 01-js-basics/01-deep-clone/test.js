// 运行：node --test
// 说明：本文件为测试用例，请勿修改。先在 solution.js 中完成实现。

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { cloneDeep } = require('./solution');

test('深拷贝：基本类型直接返回', () => {
  assert.equal(cloneDeep(42), 42);
  assert.equal(cloneDeep('str'), 'str');
  assert.equal(cloneDeep(null), null);
});

test('深拷贝：嵌套对象', () => {
  const source = { a: 1, b: { c: [1, 2, { d: 3 }] } };
  const copy = cloneDeep(source);
  assert.deepEqual(copy, source);
  assert.notEqual(copy, source);
  assert.notEqual(copy.b, source.b);
  assert.notEqual(copy.b.c, source.b.c);
});

test('深拷贝：数组', () => {
  const source = [1, [2, [3]]];
  const copy = cloneDeep(source);
  assert.deepEqual(copy, source);
  assert.notEqual(copy, source);
});

test('深拷贝：循环引用不爆栈', () => {
  const a = { name: 'a' };
  a.self = a;
  const copy = cloneDeep(a);
  assert.equal(copy.self, copy);
  assert.notEqual(copy, a);
});
