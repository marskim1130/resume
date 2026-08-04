// 运行：node --test
// 说明：本文件为测试用例，请勿修改。先在 solution.js 中完成实现。

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { MyPromise } = require('./solution');

test('MyPromise.allSettled: 全部成功', async () => {
  const result = await MyPromise.allSettled([
    new MyPromise((resolve) => resolve(1)),
    new MyPromise((resolve) => resolve(2)),
  ]);
  assert.deepEqual(result, [
    { status: 'fulfilled', value: 1 },
    { status: 'fulfilled', value: 2 },
  ]);
});

test('MyPromise.allSettled: 部分失败不短路', async () => {
  const err = new Error('x');
  const result = await MyPromise.allSettled([
    new MyPromise((resolve) => resolve(1)),
    new MyPromise((resolve, reject) => reject(err)),
  ]);
  assert.equal(result[0].status, 'fulfilled');
  assert.equal(result[1].status, 'rejected');
  assert.equal(result[1].value, err);
});

test('MyPromise.allSettled: 空数组', async () => {
  assert.deepEqual(await MyPromise.allSettled([]), []);
});
