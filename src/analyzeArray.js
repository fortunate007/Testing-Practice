function analyzeArray(arr) {
  const length = arr.length;
  const sum = arr.reduce((total, num) => total + num, 0);

  return {
    average: sum / length,
    min: Math.min(...arr),
    max: Math.max(...arr),
    length,
  };
}

export default analyzeArray;
