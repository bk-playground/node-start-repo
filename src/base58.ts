/** The Bitcoin Base58 alphabet. */
export const BASE58_ALPHABET = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";

const BASE58_LOOKUP = new Map(
  Array.from(BASE58_ALPHABET, (character, index) => [character, index]),
);

/**
 * Encodes bytes using the Bitcoin Base58 alphabet.
 *
 * Leading zero bytes are preserved as `1` characters.
 */
export function encodeBase58(input: Uint8Array): string {
  if (input.length === 0) {
    return "";
  }

  let leadingZeroes = 0;
  while (leadingZeroes < input.length && input[leadingZeroes] === 0) {
    leadingZeroes++;
  }

  if (leadingZeroes === input.length) {
    return BASE58_ALPHABET[0].repeat(leadingZeroes);
  }

  // Little-endian digits in base 58.
  const digits = [0];
  for (let inputIndex = leadingZeroes; inputIndex < input.length; inputIndex++) {
    let carry = input[inputIndex];

    for (let digitIndex = 0; digitIndex < digits.length; digitIndex++) {
      carry += digits[digitIndex] * 256;
      digits[digitIndex] = carry % 58;
      carry = Math.floor(carry / 58);
    }

    while (carry > 0) {
      digits.push(carry % 58);
      carry = Math.floor(carry / 58);
    }
  }

  let encoded = BASE58_ALPHABET[0].repeat(leadingZeroes);
  for (let index = digits.length - 1; index >= 0; index--) {
    encoded += BASE58_ALPHABET[digits[index]];
  }

  return encoded;
}

/**
 * Decodes a Bitcoin-alphabet Base58 string into bytes.
 *
 * @throws {TypeError} If `input` contains a character outside the Base58 alphabet.
 */
export function decodeBase58(input: string): Uint8Array {
  if (input.length === 0) {
    return new Uint8Array();
  }

  let leadingZeroes = 0;
  while (leadingZeroes < input.length && input[leadingZeroes] === BASE58_ALPHABET[0]) {
    leadingZeroes++;
  }

  if (leadingZeroes === input.length) {
    return new Uint8Array(leadingZeroes);
  }

  // Little-endian digits in base 256.
  const bytes = [0];
  for (let inputIndex = leadingZeroes; inputIndex < input.length; inputIndex++) {
    const character = input[inputIndex];
    const value = BASE58_LOOKUP.get(character);

    if (value === undefined) {
      throw new TypeError(`Invalid Base58 character "${character}" at index ${inputIndex}`);
    }

    let carry = value;
    for (let byteIndex = 0; byteIndex < bytes.length; byteIndex++) {
      carry += bytes[byteIndex] * 58;
      bytes[byteIndex] = carry % 256;
      carry = Math.floor(carry / 256);
    }

    while (carry > 0) {
      bytes.push(carry % 256);
      carry = Math.floor(carry / 256);
    }
  }

  const decoded = new Uint8Array(leadingZeroes + bytes.length);
  for (let index = 0; index < bytes.length; index++) {
    decoded[decoded.length - 1 - index] = bytes[index];
  }

  return decoded;
}
