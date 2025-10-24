const { add, subtract, multiply, divide } = require('./calculator');

test('Adds two numbers', () => {
  expect(add(3, 3)).toBe(6);
});

test('Subtracts two numbers', () => {
  expect(subtract(6, 2)).toBe(4);
});

test('Multiplies two numbers', () => {
  expect(multiply(3, 3)).toBe(9);
});

test('Divides two numbers', () => {
  expect(divide(8, 2)).toBe(4);
});

test('Warn while dividing by zero', () => {
  expect(() => divide(5, 0)).toThrow('Cannot divide by zero');
});
