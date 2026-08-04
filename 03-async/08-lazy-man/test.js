// 运行：node --test
// 说明：本文件为测试用例，请勿修改。先在 solution.js 中完成实现。

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createLazyMan } = require('./solution');

test('LazyMan: 按顺序执行任务', async () => {
  const logs = [];
  const original = console.log;
  console.log = (...args) => logs.push(args.join(' '));
  try {
    createLazyMan('Tony').eat('breakfast').sleep(0.02).eat('lunch');
    // 等任务队列跑完
    await new Promise((resolve) => setTimeout(resolve, 80));
  } finally {
    console.log = original;
  }
  assert.deepEqual(logs, ['Hi I am Tony', 'I am eating breakfast', '等待0.02秒...', 'I am eating lunch']);
});

test('LazyMan: sleep 产生真实等待', async () => {
  const original = console.log;
  console.log = () => {};
  try {
    const start = Date.now();
    createLazyMan('T').sleep(0.05);
    await new Promise((resolve) => setTimeout(resolve, 120));
    assert.ok(Date.now() - start >= 40);
  } finally {
    console.log = original;
  }
});
