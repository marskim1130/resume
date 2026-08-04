/**
 * 手写 Promise.all（作为 MyPromise 的静态方法）
 */
class MyPromise {
  constructor(executor) {
    // TODO: 实现状态机与 then
  }
  then(onFulfilled, onRejected) {
    // TODO
  }
  static all(promises) {
    // TODO: 全部成功按序 resolve，任一失败 reject
  }
}

module.exports = { MyPromise };
