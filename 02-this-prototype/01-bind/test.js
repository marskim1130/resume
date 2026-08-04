// 运行：node --test
// 说明：本文件为测试用例，请勿修改。先在 solution.js 中完成实现。

const { test } = require('node:test');
const assert = require('node:assert/strict');
require('./solution');

test('bind2: 绑定 this 与参数', () => {
  const obj = { name: 'obj' };
  function fn(a, b) {
    return this.name + a + b;
  }
  const bound = fn.bind2(obj, 1);
  assert.equal(bound(2), 'obj12');
});

test('bind2: 预设参数柯里化', () => {
  function add(a, b, c) {
    return a + b + c;
  }
  assert.equal(add.bind2(null, 1)(2, 3), 6);
  assert.equal(add.bind2(null, 1, 2)(3), 6);
});

test('bind2: new 调用时 this 指向实例', () => {
  function Person(name, age) {
    this.name = name;
    this.age = age;
  }
  const BoundPerson = Person.bind2({ fake: true }, 'Tom');
  const p = new BoundPerson(18);
  assert.equal(p.name, 'Tom');
  assert.equal(p.age, 18);
  assert.ok(p instanceof Person);
});

test('bind2: 非函数调用抛错', () => {
  assert.throws(() => Function.prototype.bind2.call(42, null), /not callable/);
});
