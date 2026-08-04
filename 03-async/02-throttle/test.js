// 运行：node --test
// 说明：本文件为测试用例，请勿修改。先在 solution.js 中完成实现。
// throttle 依赖真实时间戳（Date.now），故用真实 setTimeout 等待，而非 mock.timers

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { throttle } = require('./solution');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

test('throttle: wait 内只执行一次', async () => {
  let count = 0;
  const fn = throttle(() => count++, 30);
  fn(); fn(); fn();
  assert.equal(count, 1);
  await sleep(40);
  fn();
  assert.equal(count, 2);
});

test('throttle: leading=false 首次不执行', async () => {
  let count = 0;
  const fn = throttle(() => count++, 30, { leading: false });
  fn();
  assert.equal(count, 0);
  await sleep(40);
  fn();
  assert.equal(count, 1);
});

test('throttle: trailing 补执行', async () => {
  let count = 0;
  const fn = throttle(() => count++, 30);
  fn();
  await sleep(15);
  fn(); // 等待期内触发，trailing 补执行
  await sleep(40);
  assert.equal(count, 2);
});

test('throttle: cancel 取消 trailing', async () => {
  let count = 0;
  const fn = throttle(() => count++, 30);
  fn();
  fn.cancel();
  await sleep(50);
  assert.equal(count, 1);
});
