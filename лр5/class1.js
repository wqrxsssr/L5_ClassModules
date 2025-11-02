class Order {
  #isProcessed = false;

  constructor(volume, name, isAlcohol) {
    this._volume = volume;
    this._name = name;
    this._isAlcohol = isAlcohol;
  }

  // геттеры и сеттеры
  get volume() { return this._volume; }
  set volume(v) { this._volume = v; }

  get name() { return this._name; }
  set name(n) { this._name = n; }

  get isAlcohol() { return this._isAlcohol; }
  set isAlcohol(a) { this._isAlcohol = a; }

  // прайват метод
  #mixWithBeer() {
    this._isAlcohol = true;
  }

  // паблик методы
  show() {
    console.log(`Volume: ${this._volume}, Name: ${this._name}, Alcohol: ${this._isAlcohol}`);
  }

  delete() {
    this._volume = null;
    this._name = null;
    this._isAlcohol = null;
  }

  copy() {
    return this;
  }

  static clone(order) {
    return new Order(order.volume, order.name, order.isAlcohol);
  }
}

export default Order;
