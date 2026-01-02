export default class Character {
  constructor(baseAttack) {
    this._baseAttack = baseAttack;
    this._distance = 1;
    this._stoned = false;
  }

  set attack(value) {
    this._baseAttack = value;
  }

  get attack() {
    // линейное падение
    let result = this._baseAttack * (1 - (this._distance - 1) * 0.1);

    // защита от отрицательного процента
    if (result < 0) {
      result = 0;
    }

    // дурман
    if (this._stoned) {
      result -= Math.log2(this._distance) * 5;
    }

    return Math.floor(Math.max(result, 0));
  }

  set distance(value) {
    this._distance = value;
  }

  get distance() {
    return this._distance;
  }

  set stoned(value) {
    this._stoned = Boolean(value);
  }

  get stoned() {
    return this._stoned;
  }
}
