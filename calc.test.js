import test from "node:test";
import assert from "node:assert";
import { add, maximum } from "./calc.js";
test("add", () => assert.equal(add(2, 2), 4));
test("maximum", () => {
  assert.equal(maximum(1, 2), 2);
  assert.equal(maximum(5, 3), 5);
  assert.equal(maximum(4, 4), 4);
});
