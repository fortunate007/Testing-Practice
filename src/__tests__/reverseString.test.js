import reverseString from '../reverseString';

test('reverses a simple word', () => {
  expect(reverseString('hello')).toBe('olleh');
});

test('reverses a string with multiple words', () => {
  expect(reverseString('Hello World')).toBe('dlroW olleH');
});

test('handles a palindrome', () => {
  expect(reverseString('racecar')).toBe('racecar');
});

test('handles an empty string', () => {
  expect(reverseString('')).toBe('');
});

test('handles a single character', () => {
  expect(reverseString('x')).toBe('x');
});
