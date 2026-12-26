import { test } from "node:test";
import { strict as assert } from "node:assert";
import { calculateTotal } from "./total";

test("calculateTotal sums price times quantity", () => {
  const total = calculateTotal([
    { price: 10, quantity: 2 },
    { price: 5, quantity: 3 },
  ]);
  assert.equal(total, 35);
});

test("calculateTotal is zero for an empty cart", () => {
  assert.equal(calculateTotal([]), 0);
});
