const test = require("node:test");
const assert = require("node:assert");
const { next } = require("./app.js");

test("click से गिनती एक बढ़ती है", () => {
  assert.strictEqual(next(0), 1);
  assert.strictEqual(next(5), 6);
});
