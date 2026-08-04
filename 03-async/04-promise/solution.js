/**
 * 手写 Promise
 * 要求：状态机 + then 链式 + catch，测试依赖 then 实现
 */
class MyPromise {
  constructor(executor) {
    // TODO: 初始化状态/值，执行 executor
  }
  then(onFulfilled, onRejected) {
    // TODO: 支持链式调用
  }
  catch(onRejected) {
    // TODO
  }
}

module.exports = { MyPromise };
