// 运行：node --test
// 说明：本文件为测试用例，请勿修改。先在 solution.js 中完成实现。

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { compose, pipe } = require('./solution');

test('compose: 从右到左执行', () => {
  const add1 = (x) => x + 1;
  const multiply2 = (x) => x * 2;
  assert.equal(compose(multiply2, add1)(5), 12);
});

test('compose: 空参返回恒等函数', () => {
  assert.equal(compose()(42), 42);
});

test('compose: 单函数直接返回', () => {
  const f = (x) => x + 1;
  assert.equal(compose(f)(1), 2);
});

test('compose: 多函数链', () => {
  const fns = [(x) => x + 1, (x) => x * 2, (x) => x - 3];
  assert.equal(compose(...fns)(10), (10 - 3) * 2 + 1);
});

test('pipe: 从左到右执行', () => {
  const add1 = (x) => x + 1;
  const multiply2 = (x) => x * 2;
  assert.equal(pipe(add1, multiply2)(5), 12);
});
