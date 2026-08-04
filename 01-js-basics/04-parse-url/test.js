// 运行：node --test
// 说明：本文件为测试用例，请勿修改。先在 solution.js 中完成实现。

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { parseParam } = require('./solution');

test('parseParam: 基本解析与数字转换', () => {
  assert.deepEqual(parseParam('http://a.com?a=1&b=2'), { a: 1, b: 2 });
});

test('parseParam: 重复 key 合并为数组', () => {
  assert.deepEqual(parseParam('http://a.com?a=1&a=2'), { a: [1, 2] });
});

test('parseParam: 无 value 的参数为 true', () => {
  assert.deepEqual(parseParam('http://a.com?flag'), { flag: true });
});

test('parseParam: URL 解码', () => {
  assert.deepEqual(parseParam('http://a.com?name=%E5%BC%A0%E4%B8%89'), { name: '张三' });
});
