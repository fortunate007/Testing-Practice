import capitalize from '../capitalize';

test('capitalizes the first letter of a lowercase word', () => {
  expect(capitalize('hello')).toBe('Hello');
});

test('leaves an already-capitalized word unchanged', () => {
  expect(capitalize('World')).toBe('World');
});

test('capitalizes only the first letter, leaving the rest as-is', () => {
  expect(capitalize('javaScript')).toBe('JavaScript');
});

test('handles a single character string', () => {
  expect(capitalize('a')).toBe('A');
});

test('handles an empty string', () => {
  expect(capitalize('')).toBe('');
});
