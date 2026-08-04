/**
 * 手写 EventBus（发布订阅）
 */
class EventBus {
  constructor() {
    // TODO: this.eventObj = {}
  }
  $on(name, callback) {
    // TODO: 订阅，返回 id
  }
  $emit(name, ...args) {
    // TODO: 触发
  }
  $off(name, id) {
    // TODO: 取消订阅
  }
  $once(name, callback) {
    // TODO: 只触发一次
  }
}

module.exports = { EventBus };
