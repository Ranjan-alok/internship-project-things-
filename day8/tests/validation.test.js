import test from "node:test";
import assert from "node:assert/strict";
import { validateSearchInput } from "../src/validation.js";

test("valid search is trimmed", () => {
  assert.deepEqual(validateSearchInput("  Morty  "), { valid: true, value: "Morty" });
});
test("empty, whitespace, and wrong-type inputs are rejected", () => {
  assert.equal(validateSearchInput("").valid, false);
  assert.equal(validateSearchInput("   ").valid, false);
  assert.equal(validateSearchInput(null).valid, false);
  assert.equal(validateSearchInput(42).valid, false);
});
test("search longer than maximum is rejected", () => {
  assert.equal(validateSearchInput("x".repeat(101)).valid, false);
});
test("maximum allowed search length is accepted", () => {
  assert.equal(validateSearchInput("x".repeat(100)).valid, true);
});

test("empty search is accepted when loading the full collection", () => {
  assert.deepEqual(validateSearchInput("", { allowEmpty: true }), { valid: true, value: "" });
  assert.deepEqual(validateSearchInput("   ", { allowEmpty: true }), { valid: true, value: "" });
});
