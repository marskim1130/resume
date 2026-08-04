// 运行：node --test
// 说明：本文件为测试用例，请勿修改。先在 solution.js 中完成实现。

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { MyPromise } = require('./solution');

test('MyPromise.race: 先 resolve 者胜出', async () => {
  const result = await MyPromise.race([
    new MyPromise((resolve) => setTimeout(() => resolve('slow'), 50)),
    new MyPromise((resolve) => setTimeout(() => resolve('fast'), 10)),
  ]);
  assert.equal(result, 'fast');
});

test('MyPromise.race: 先 reject 者也胜出', async () => {
  await assert.rejects(
    MyPromise.race([
      new MyPromise((resolve) => setTimeout(() => resolve('later'), 50)),
      new MyPromise((resolve, reject) => setTimeout(() => reject(new Error('first')), 10)),
    ]),
    /first/
  );
});

test('MyPromise.race: 普通值立即胜出', async () => {
  assert.equal(await MyPromise.race([1, new MyPromise((resolve) => setTimeout(() => resolve(2), 50))]), 1);
});
