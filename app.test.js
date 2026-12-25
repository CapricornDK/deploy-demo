const test = require("node:test");
const assert = require("node:assert");
const { next, validTheme } = require("./app.js");

test("click से गिनती एक बढ़ती है", () => {
  assert.strictEqual(next(0), 1);
  assert.strictEqual(next(5), 6);
});

test("अनजान theme की जगह हरी theme लगती है", () => {
  assert.strictEqual(validTheme("blue"), "blue");
  assert.strictEqual(validTheme("xyz"), "green");
  assert.strictEqual(validTheme(null), "green");
});
