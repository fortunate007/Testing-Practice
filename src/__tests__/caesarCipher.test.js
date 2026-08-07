import caesarCipher from '../caesarCipher';

test('shifts lowercase letters by the given factor', () => {
  expect(caesarCipher('abc', 3)).toBe('def');
});

test('wraps from z back to a', () => {
  expect(caesarCipher('xyz', 3)).toBe('abc');
});

test('wraps from Z back to A for uppercase letters', () => {
  expect(caesarCipher('XYZ', 3)).toBe('ABC');
});

test('preserves the original letter casing', () => {
  expect(caesarCipher('HeLLo', 3)).toBe('KhOOr');
});

test('leaves punctuation, spaces, and non-alphabetical characters unchanged', () => {
  expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
});

test('handles a shift of 0 by returning the same string', () => {
  expect(caesarCipher('abc', 0)).toBe('abc');
});

test('handles shifts larger than 26 by wrapping around the alphabet', () => {
  expect(caesarCipher('abc', 29)).toBe('def');
});

test('handles negative shifts', () => {
  expect(caesarCipher('def', -3)).toBe('abc');
});
