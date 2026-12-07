
import test from "node:test";
import assert from "node:assert/strict";

import { showToast } from "../toast.js";

test("Empty toast message should be rejected", () => {

    assert.throws(
        () => showToast(""),
        TypeError
    );
});

test("Whitespace toast message should be rejected", () => {

    assert.throws(
        () => showToast("   "),
        TypeError
    );
});

test("Very large toast message should be rejected", () => {

    const message = "A".repeat(10000);

    assert.throws(
        () => showToast(message),
        TypeError
    );
});

test("Wrong-type toast message should be rejected", () => {

    assert.throws(
        () => showToast(123),
        TypeError
    );
});

test("Wrong-type object should be rejected", () => {

    assert.throws(
        () => showToast({ message: "Hello" }),
        TypeError
    );
});
