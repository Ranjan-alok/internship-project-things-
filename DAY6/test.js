
import test from "node:test";
import assert from "node:assert/strict";

import { validateSearchInput }
    from "../validation.js";

test("Empty input should be rejected", () => {

    const result = validateSearchInput("");

    assert.equal(result.valid, false);
    assert.equal(
        result.message,
        "Search field cannot be empty."
    );
});

test("Whitespace input should be rejected", () => {

    const result = validateSearchInput("   ");

    assert.equal(result.valid, false);
});

test("Very large input should be rejected", () => {

    const largeInput = "A".repeat(10000);

    const result = validateSearchInput(largeInput);

    assert.equal(result.valid, false);
    assert.equal(
        result.message,
        "Input must not exceed 100 characters."
    );
});

test("Wrong-type number input should be rejected", () => {

    const result = validateSearchInput(12345);

    assert.equal(result.valid, false);
    assert.equal(result.message, "Input must be a string.");
});

test("Wrong-type object input should be rejected", () => {

    const result = validateSearchInput({
        name: "Rick"
    });

    assert.equal(result.valid, false);
});

test("Valid input should be accepted", () => {

    const result = validateSearchInput("Rick");

    assert.equal(result.valid, true);
});

test("Exactly 100 characters should be accepted", () => {

    const result = validateSearchInput("A".repeat(100));

    assert.equal(result.valid, true);
});
