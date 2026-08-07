import analyzeArray from '../analyzeArray';

test('returns the correct average, min, max, and length for an array of numbers', () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
    average: 4,
    min: 1,
    max: 8,
    length: 6,
  });
});

test('works correctly for a single-element array', () => {
  expect(analyzeArray([5])).toEqual({
    average: 5,
    min: 5,
    max: 5,
    length: 1,
  });
});

test('works correctly with negative numbers', () => {
  expect(analyzeArray([-2, -4, 6])).toEqual({
    average: 0,
    min: -4,
    max: 6,
    length: 3,
  });
});
