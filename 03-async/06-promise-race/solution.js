/**
 * 手写 Promise.race（作为 MyPromise 的静态方法）
 */
class MyPromise {
  constructor(executor) {
    // TODO
  }
  then(onFulfilled, onRejected) {
    // TODO
  }
  static race(promises) {
    // TODO: 最先 settle 者胜出
  }
}

module.exports = { MyPromise };
