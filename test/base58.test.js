import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { decodeBase58, encodeBase58 } from "../dist/index.js";

describe("Base58", () => {
  const vectors = [
    { bytes: [], encoded: "" },
    { bytes: [0], encoded: "1" },
    { bytes: [0, 0, 1], encoded: "112" },
    { bytes: [255], encoded: "5Q" },
    {
      bytes: Array.from(new TextEncoder().encode("Hello World")),
      encoded: "JxF12TrwUP45BMd",
    },
  ];

  for (const { bytes, encoded } of vectors) {
    it(`encodes ${JSON.stringify(bytes)} as ${JSON.stringify(encoded)}`, () => {
      assert.equal(encodeBase58(Uint8Array.from(bytes)), encoded);
    });

    it(`decodes ${JSON.stringify(encoded)}`, () => {
      assert.deepEqual(decodeBase58(encoded), Uint8Array.from(bytes));
    });
  }

  it("round-trips byte arrays", () => {
    for (let length = 0; length < 128; length++) {
      const bytes = Uint8Array.from({ length }, (_, index) => (length * 31 + index * 17) % 256);
      assert.deepEqual(decodeBase58(encodeBase58(bytes)), bytes);
    }
  });

  it("rejects characters outside the alphabet", () => {
    assert.throws(() => decodeBase58("10"), {
      name: "TypeError",
      message: 'Invalid Base58 character "0" at index 1',
    });
  });
});
