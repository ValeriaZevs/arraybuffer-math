import Magician from '../Magician';
import Daemon from '../Daemon';
import Character from '../Character'; 


describe('Math (log/trig): Magician/Daemon attack calculation', () => {
  test('linear damage decrease without stoned (Magician)', () => {
    const mage = new Magician(100);

    mage.distance = 1;
    expect(mage.attack).toBe(100);

    mage.distance = 2;
    expect(mage.attack).toBe(90);

    mage.distance = 5;
    expect(mage.attack).toBe(60);
  });

  test('stoned decreases attack by log2(distance)*5 after linear calc (example)', () => {
    const mage = new Magician(100);

    mage.distance = 2;
    mage.stoned = true;

    // 100 * 0.9 = 90; 90 - log2(2)*5 = 90 - 5 = 85
    expect(mage.attack).toBe(85);
  });

  test('attack cannot go below 0 and is floored (Daemon)', () => {
    const demon = new Daemon(10);

    demon.distance = 3;      // 10 * 0.8 = 8
    demon.stoned = true;     // 8 - log2(3)*5 ≈ 8 - 7.924... ≈ 0.075...
    expect(demon.attack).toBe(0);
  });

  test('stoned setter converts to boolean and attack setter changes base', () => {
    const mage = new Magician(50);

    mage.stoned = 'yes';
    expect(mage.stoned).toBe(true);

    mage.attack = 100;
    mage.distance = 1;
    expect(mage.attack).toBe(100);
  });
});

test('linear calculation is clamped to 0 when distance is too large (covers negative branch + distance getter)', () => {
  const mage = new Magician(100);

  mage.distance = 20;          
  mage.stoned = false;       
  expect(mage.distance).toBe(20); 
  expect(mage.attack).toBe(0);   
});

test('Magician and Daemon constructors run (covers Magician.js/Daemon.js)', () => {
  const mage = new Magician(10);
  const demon = new Daemon(10);

  expect(mage).toBeInstanceOf(Character);
  expect(demon).toBeInstanceOf(Character);

  expect(mage.type).toBe('Magician');
  expect(demon.type).toBe('Daemon');
});
