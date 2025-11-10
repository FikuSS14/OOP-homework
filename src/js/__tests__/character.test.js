import Character from '../character.js';
import Bowman from '../bowman.js';
import Swordsman from '../swordsman.js';
import Magician from '../magician.js';
import Undead from '../undead.js';
import Zombie from '../zombie.js';
import Daemon from '../daemon.js';

describe('Character validation', () => {
  test('throws on short name', () => {
    expect(() => new Character('A', 'Bowman', 25, 25)).toThrow('Name length error');
  });

  test('throws on long name', () => {
    expect(() => new Character('VeryLongName', 'Bowman', 25, 25)).toThrow('Name length error');
  });

  test('throws on invalid type', () => {
    expect(() => new Character('Tom', 'Knight', 25, 25)).toThrow('Character type error');
  });

  test('throws on non-number stats', () => {
    expect(() => new Character('Tom', 'Bowman', '25', 25)).toThrow('Attack and defence must be numbers');
  });
});

describe('Character instances', () => {
  test('Bowman', () => {
    const bowman = new Bowman('Tom');
    expect(bowman).toMatchObject({
      name: 'Tom',
      type: 'Bowman',
      health: 100,
      level: 1,
      attack: 25,
      defence: 25,
    });
  });

  test('Swordsman', () => {
    const swordsman = new Swordsman('Ron');
    expect(swordsman).toMatchObject({
      name: 'Ron',
      type: 'Swordsman',
      health: 100,
      level: 1,
      attack: 40,
      defence: 10,
    });
  });

  test('Magician', () => {
    const magician = new Magician('Zac');
    expect(magician).toMatchObject({
      name: 'Zac',
      type: 'Magician',
      health: 100,
      level: 1,
      attack: 10,
      defence: 40,
    });
  });

  test('Undead', () => {
    const undead = new Undead('Eddy');
    expect(undead).toMatchObject({
      name: 'Eddy',
      type: 'Undead',
      health: 100,
      level: 1,
      attack: 25,
      defence: 25,
    });
  });

  test('Zombie', () => {
    const zombie = new Zombie('Mike');
    expect(zombie).toMatchObject({
      name: 'Mike',
      type: 'Zombie',
      health: 100,
      level: 1,
      attack: 40,
      defence: 10,
    });
  });

  test('Daemon', () => {
    const daemon = new Daemon('Chris');
    expect(daemon).toMatchObject({
      name: 'Chris',
      type: 'Daemon',
      health: 100,
      level: 1,
      attack: 10,
      defence: 40,
    });
  });
});

describe('Character methods', () => {
  let bowman;

  beforeEach(() => {
    bowman = new Bowman('Tom');
  });

  test('levelUp increases stats and resets health', () => {
    bowman.levelUp();
    expect(bowman.level).toBe(2);
    expect(bowman.attack).toBe(30);
    expect(bowman.defence).toBe(30);
    expect(bowman.health).toBe(100);
  });

  test('levelUp throws on dead character', () => {
    bowman.health = 0;
    expect(() => bowman.levelUp()).toThrow("Can't level up a dead character");
  });

  test('damage applies formula correctly', () => {
    bowman.damage(40);
    expect(bowman.health).toBe(70); 
  });

  test('damage caps health at 0', () => {
    bowman.damage(200);
    expect(bowman.health).toBe(0);
  });

  test('damage throws on negative points', () => {
    expect(() => bowman.damage(-10)).toThrow('Damage points must be a non-negative number');
  });
});