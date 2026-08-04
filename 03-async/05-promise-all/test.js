// 运行：node --test
// 说明：本文件为测试用例，请勿修改。先在 solution.js 中完成实现。

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { MyPromise } = require('./solution');

test('MyPromise.all: 全部成功按序返回', async () => {
  const result = await MyPromise.all([
    new MyPromise((resolve) => setTimeout(() => resolve(1), 30)),
    new MyPromise((resolve) => resolve(2)),
    3,
  ]);
  assert.deepEqual(result, [1, 2, 3]);
});

test('MyPromise.all: 任一失败则 reject', async () => {
  await assert.rejects(
    MyPromise.all([
      new MyPromise((resolve) => resolve(1)),
      new MyPromise((resolve, reject) => reject(new Error('x'))),
    ]),
    /x/
  );
});

test('MyPromise.all: 空数组立即 resolve', async () => {
  assert.deepEqual(await MyPromise.all([]), []);
});
