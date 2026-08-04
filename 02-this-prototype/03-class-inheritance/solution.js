/**
 * 手写 class 继承：BaseMenu + ButtonMenu + SelectMenu + ModalMenu
 */
class BaseMenu {
  constructor(title, icon) {
    // TODO: 初始化 title / icon
  }
  isDisabled() {
    // TODO
  }
}

class ButtonMenu extends BaseMenu {
  exec() {
    // TODO: 打印 'hello'
  }
}

class SelectMenu extends BaseMenu {
  exec() {
    // TODO: 返回 ['item1', 'item2', 'item3']
  }
}

class ModalMenu extends BaseMenu {
  exec() {
    // TODO: 返回 <div>modal</div> 元素
  }
}

module.exports = { BaseMenu, ButtonMenu, SelectMenu, ModalMenu };
