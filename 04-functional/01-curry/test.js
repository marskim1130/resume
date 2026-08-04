// 运行：node --test
// 说明：本文件为测试用例，请勿修改。先在 solution.js 中完成实现。

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { curry } = require('./solution');

test('curry: 逐个传参', () => {
  const add = (a, b, c) => a + b + c;
  assert.equal(curry(add)(1)(2)(3), 6);
});

test('curry: 分批传参', () => {
  const add = (a, b, c) => a + b + c;
  assert.equal(curry(add)(1, 2)(3), 6);
  assert.equal(curry(add)(1)(2, 3), 6);
});

test('curry: 一次传完直接执行', () => {
  const add = (a, b) => a + b;
  assert.equal(curry(add)(1, 2), 3);
});

test('curry: 占位符', () => {
  const add = (a, b, c) => a + b + c;
  const _ = '_';
  assert.equal(curry(add, _)(1, _, 3)(2), 6);
  assert.equal(curry(add, _)(_, 2)(1)(3), 6);
});
