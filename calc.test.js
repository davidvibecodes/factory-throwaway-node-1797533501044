import test from "node:test";
import assert from "node:assert";
import { add, power } from "./calc.js";
test("add", () => assert.equal(add(2, 2), 4));
test("power", () => assert.equal(power(2, 10), 1024));
