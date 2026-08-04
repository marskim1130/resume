/**
 * 手写 LazyMan：链式调用 + sleep 机制（任务队列）
 */
class LazyMan {
  constructor(name) {
    // TODO: 初始化任务队列，setTimeout(0) 后启动
  }
  eat(food) {
    // TODO: 入队打印 'I am eating xxx'
  }
  sleep(seconds) {
    // TODO: 入队等待 seconds 秒
  }
}

// 工厂函数
function createLazyMan(name) {
  return new LazyMan(name);
}

module.exports = { LazyMan, createLazyMan };
