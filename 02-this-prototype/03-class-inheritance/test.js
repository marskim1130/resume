// 运行：node --test
// 说明：本文件为测试用例，请勿修改。先在 solution.js 中完成实现。

const { test } = require('node:test');
const assert = require('node:assert/strict');
// 测试环境无 DOM，mock 一个最小 document
global.document = {
  createElement(tag) {
    return { tagName: tag.toUpperCase(), innerText: '' };
  },
};
const { BaseMenu, ButtonMenu, SelectMenu, ModalMenu } = require('./solution');

test('BaseMenu: 公共属性与方法', () => {
  const menu = new BaseMenu('t', 'i');
  assert.equal(menu.title, 't');
  assert.equal(menu.icon, 'i');
  assert.equal(menu.isDisabled(), false);
});

test('ButtonMenu: exec 打印 hello', () => {
  const menu = new ButtonMenu('btn', 'icon');
  assert.ok(menu instanceof BaseMenu);
  const logs = [];
  const original = console.log;
  console.log = (...args) => logs.push(args);
  try {
    menu.exec();
  } finally {
    console.log = original;
  }
  assert.deepEqual(logs, [['hello']]);
});

test('SelectMenu: exec 返回数组', () => {
  const menu = new SelectMenu('sel', 'icon');
  assert.deepEqual(menu.exec(), ['item1', 'item2', 'item3']);
});

test('ModalMenu: exec 返回 div 元素', () => {
  const menu = new ModalMenu('modal', 'icon');
  const el = menu.exec();
  assert.equal(el.tagName, 'DIV');
  assert.equal(el.innerText, 'modal');
});
