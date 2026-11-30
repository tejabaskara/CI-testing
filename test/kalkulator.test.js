import { test } from "node:test";
import assert from "node:assert/strict";
import { tambah, kali, kurang, complex } from "../src/kalkulator.js";

test("tambah 2 + 3 = 5", () => {
  assert.equal(tambah(2, 3), 5);
});

test("kali 4 x 5 = 20", () => {
  assert.equal(kali(4, 5), 20);
});

test("kurang 4 - 5 = -1", () => {
  assert.equal(kurang(4, 5), -1);
});

test("complex (4 + 5) x (5 - 4) = 9", () => {
  assert.equal(complex(4, 5), 9);
});
