// 运行：node --test
// 说明：本文件为测试用例，请勿修改。先在 solution.js 中完成实现。

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { red, green, yellow, light } = require('./solution');

test('light: wait 毫秒后调用回调', async () => {
  const start = Date.now();
  let called = false;
  await light(() => {
    called = true;
  }, 30);
  assert.equal(called, true);
  assert.ok(Date.now() - start >= 25);
});

test('light: 返回 Promise 可 await', async () => {
  const result = light(() => {}, 10);
  assert.ok(result instanceof Promise);
  await result;
});

test('red/green/yellow 存在', () => {
  assert.equal(typeof red, 'function');
  assert.equal(typeof green, 'function');
  assert.equal(typeof yellow, 'function');
});
