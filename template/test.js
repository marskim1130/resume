// 运行：node --test
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { yourFunction } = require('./solution');

test('示例测试', () => {
  assert.equal(yourFunction(), true);
});
