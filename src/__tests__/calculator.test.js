import calculator from '../calculator';

describe('add', () => {
  test('adds two positive numbers', () => {
    expect(calculator.add(2, 3)).toBe(5);
  });

  test('adds a negative and a positive number', () => {
    expect(calculator.add(-2, 3)).toBe(1);
  });

  test('adds two negative numbers', () => {
    expect(calculator.add(-2, -3)).toBe(-5);
  });
});

describe('subtract', () => {
  test('subtracts two positive numbers', () => {
    expect(calculator.subtract(5, 3)).toBe(2);
  });

  test('subtracts a larger number from a smaller one', () => {
    expect(calculator.subtract(3, 5)).toBe(-2);
  });

  test('subtracting zero returns the original number', () => {
    expect(calculator.subtract(7, 0)).toBe(7);
  });
});

describe('divide', () => {
  test('divides two positive numbers evenly', () => {
    expect(calculator.divide(10, 2)).toBe(5);
  });

  test('divides and returns a decimal result', () => {
    expect(calculator.divide(7, 2)).toBe(3.5);
  });

  test('dividing by zero returns Infinity', () => {
    expect(calculator.divide(5, 0)).toBe(Infinity);
  });
});

describe('multiply', () => {
  test('multiplies two positive numbers', () => {
    expect(calculator.multiply(4, 3)).toBe(12);
  });

  test('multiplying by zero returns zero', () => {
    expect(calculator.multiply(5, 0)).toBe(0);
  });

  test('multiplying two negative numbers returns a positive number', () => {
    expect(calculator.multiply(-2, -3)).toBe(6);
  });
});
