import Character from './Character';

export default class Daemon extends Character {
  constructor(baseAttack) {
    super(baseAttack);
    this.type = 'Daemon';
  }
}
