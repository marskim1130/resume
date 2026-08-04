// 运行：node --test
// 说明：本文件为测试用例，请勿修改。先在 solution.js 中完成实现。

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { EventBus } = require('./solution');

test('EventBus: on + emit 传参', () => {
  const bus = new EventBus();
  const received = [];
  bus.$on('click', (a, b) => received.push([a, b]));
  bus.$emit('click', 1, 2);
  assert.deepEqual(received, [[1, 2]]);
});

test('EventBus: 多个订阅都触发', () => {
  const bus = new EventBus();
  let count = 0;
  bus.$on('e', () => count++);
  bus.$on('e', () => count++);
  bus.$emit('e');
  assert.equal(count, 2);
});

test('EventBus: off 取消订阅', () => {
  const bus = new EventBus();
  let count = 0;
  const id = bus.$on('e', () => count++);
  bus.$emit('e');
  bus.$off('e', id);
  bus.$emit('e');
  assert.equal(count, 1);
});

test('EventBus: once 只触发一次', () => {
  const bus = new EventBus();
  let count = 0;
  bus.$once('e', () => count++);
  bus.$emit('e');
  bus.$emit('e');
  assert.equal(count, 1);
});
