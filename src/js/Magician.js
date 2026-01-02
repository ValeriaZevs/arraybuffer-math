import Character from './Character';

export default class Magician extends Character {
  constructor(baseAttack) {
    super(baseAttack);
    this.type = 'Magician';
  }
}
