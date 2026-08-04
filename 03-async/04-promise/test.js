// 运行：node --test
// 说明：本文件为测试用例，请勿修改。先在 solution.js 中完成实现。

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { MyPromise } = require('./solution');

test('MyPromise: resolve 后 then 拿到值', async () => {
  const p = new MyPromise((resolve) => resolve(42));
  const value = await p;
  assert.equal(value, 42);
});

test('MyPromise: 异步 resolve', async () => {
  const p = new MyPromise((resolve) => setTimeout(() => resolve('ok'), 10));
  assert.equal(await p, 'ok');
});

test('MyPromise: reject 后 catch 拿到错误', async () => {
  const p = new MyPromise((resolve, reject) => reject(new Error('boom')));
  await assert.rejects(p, /boom/);
});

test('MyPromise: then 链式调用', async () => {
  const result = await new MyPromise((resolve) => resolve(1))
    .then((x) => x + 1)
    .then((x) => x * 2);
  assert.equal(result, 4);
});

test('MyPromise: then 返回新 Promise 透传', async () => {
  const result = await new MyPromise((resolve) => resolve(1)).then((x) =>
    new MyPromise((resolve) => setTimeout(() => resolve(x + 100), 10))
  );
  assert.equal(result, 101);
});

test('MyPromise: 状态不可逆', async () => {
  const p = new MyPromise((resolve, reject) => {
    resolve(1);
    reject(new Error('ignored'));
  });
  assert.equal(await p, 1);
});
