// 运行：node --test
// 说明：本文件为测试用例，请勿修改。先在 solution.js 中完成实现。

const { test } = require('node:test');
const assert = require('node:assert/strict');
require('./solution');

test('call2: 绑定 this 并传参', () => {
  const obj = { n: 10 };
  function add(a, b) {
    return this.n + a + b;
  }
  assert.equal(add.call2(obj, 1, 2), 13);
});

test('apply2: 数组传参', () => {
  const obj = { n: 10 };
  function add(a, b) {
    return this.n + a + b;
  }
  assert.equal(add.apply2(obj, [1, 2]), 13);
});

test('call2: context 为 null 时 this 指向全局', () => {
  function getGlobal() {
    return this;
  }
  assert.equal(getGlobal.call2(null), globalThis);
});

test('apply2: 不污染 context 对象', () => {
  const obj = {};
  function f() {
    return 1;
  }
  f.apply2(obj, []);
  assert.deepEqual(Object.keys(obj), []);
});
