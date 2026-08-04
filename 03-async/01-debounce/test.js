// 运行：node --test
// 说明：本文件为测试用例，请勿修改。先在 solution.js 中完成实现。

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { debounce } = require('./solution');

test('debounce: 连续触发只执行一次', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  let count = 0;
  const fn = debounce(() => count++, 100);
  fn(); fn(); fn();
  t.mock.timers.tick(50);
  assert.equal(count, 0);
  t.mock.timers.tick(100);
  assert.equal(count, 1);
});

test('debounce: 期间再次触发会重置计时', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  let count = 0;
  const fn = debounce(() => count++, 100);
  fn();
  t.mock.timers.tick(80);
  fn(); // 重置
  t.mock.timers.tick(80);
  assert.equal(count, 0);
  t.mock.timers.tick(100);
  assert.equal(count, 1);
});

test('debounce: immediate 立即执行', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  let count = 0;
  const fn = debounce(() => count++, 100, true);
  fn();
  assert.equal(count, 1);
  fn();
  assert.equal(count, 1);
  t.mock.timers.tick(100);
  fn();
  assert.equal(count, 2);
});

test('debounce: cancel 取消执行', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  let count = 0;
  const fn = debounce(() => count++, 100);
  fn();
  fn.cancel();
  t.mock.timers.tick(200);
  assert.equal(count, 0);
});

test('debounce: 保留 this 与参数', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const obj = {
    value: 1,
    fn: debounce(function (x) {
      this.value += x;
    }, 100),
  };
  obj.fn(2);
  t.mock.timers.tick(100);
  assert.equal(obj.value, 3);
});
