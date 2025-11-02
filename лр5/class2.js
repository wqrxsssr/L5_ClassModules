import Order from './Order.js';

class MineralWater extends Order {
  constructor(volume, name, isAlcohol, isCarbonated) {
    super(volume, name, isAlcohol);
    this._isCarbonated = isCarbonated;
  }

  get isCarbonated() { return this._isCarbonated; }
  set isCarbonated(c) { this._isCarbonated = c; }

  // переопределение методов
  show() {
    console.log(`Volume: ${this.volume}, Name: ${this.name}, Alcohol: ${this.isAlcohol}, Carbonated: ${this.isCarbonated}`);
  }

  delete() {
    super.delete();
    this._isCarbonated = null;
  }

  copy() {
    return this;
  }

  static clone(order) {
    return new MineralWater(order.volume, order.name, order.isAlcohol, order.isCarbonated);
  }
}

export default MineralWater;
