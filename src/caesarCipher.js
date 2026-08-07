const ALPHABET_LENGTH = 26;
const LOWER_A = 'a'.charCodeAt(0);
const UPPER_A = 'A'.charCodeAt(0);

function isLowerCase(char) {
  return char >= 'a' && char <= 'z';
}

function isUpperCase(char) {
  return char >= 'A' && char <= 'Z';
}

function normalizeShift(shift) {
  // Handles negative shifts and shifts larger than the alphabet length.
  return ((shift % ALPHABET_LENGTH) + ALPHABET_LENGTH) % ALPHABET_LENGTH;
}

function shiftChar(char, shift) {
  const normalizedShift = normalizeShift(shift);

  if (isLowerCase(char)) {
    const code = char.charCodeAt(0) - LOWER_A;
    return String.fromCharCode(((code + normalizedShift) % ALPHABET_LENGTH) + LOWER_A);
  }

  if (isUpperCase(char)) {
    const code = char.charCodeAt(0) - UPPER_A;
    return String.fromCharCode(((code + normalizedShift) % ALPHABET_LENGTH) + UPPER_A);
  }

  // Non-alphabetical characters (punctuation, spaces, numbers, etc.) are unchanged.
  return char;
}

function caesarCipher(str, shift) {
  return str
    .split('')
    .map((char) => shiftChar(char, shift))
    .join('');
}

export default caesarCipher;
