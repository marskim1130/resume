// 运行：node --test
// 说明：本文件为测试用例，请勿修改。先在 solution.js 中完成实现。

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { vnode } = require('./solution');

test('vnode: 根节点结构', () => {
  assert.equal(vnode.tag, 'div');
  assert.deepEqual(vnode.props, { class: 'container' });
  assert.equal(vnode.children.length, 2);
});

test('vnode: img 子节点', () => {
  assert.equal(vnode.children[0].tag, 'img');
  assert.deepEqual(vnode.children[0].props, { src: 'x1.png' });
});

test('vnode: p 子节点与文本', () => {
  assert.equal(vnode.children[1].tag, 'p');
  assert.deepEqual(vnode.children[1].children, ['hello']);
});
