const VALID_TYPES = ['Bowman', 'Swordsman', 'Magician', 'Undead', 'Zombie', 'Daemon'];

export default class Character {
  constructor(name, type, attack, defence) {
    if (typeof name !== 'string' || name.length < 2 || name.length > 10) {
      throw new Error('Name length error');
    }
    if (!VALID_TYPES.includes(type)) {
      throw new Error('Character type error');
    }
    if (typeof attack !== 'number' || typeof defence !== 'number') {
      throw new Error('Attack and defence must be numbers');
    }

    this.name = name;
    this.type = type;
    this.health = 100;
    this.level = 1;
    this.attack = attack;
    this.defence = defence;
  }

  levelUp() {
    if (this.health === 0) {
      throw new Error("Can't level up a dead character");
    }
    this.level += 1;
    this.attack = Math.round(this.attack * 1.2);
    this.defence = Math.round(this.defence * 1.2);
    this.health = 100;
  }

  damage(points) {
    if (typeof points !== 'number' || points < 0) {
      throw new Error('Damage points must be a non-negative number');
    }
    const actualDamage = points * (1 - this.defence / 100);
    this.health = Math.max(0, this.health - actualDamage);
  }
}