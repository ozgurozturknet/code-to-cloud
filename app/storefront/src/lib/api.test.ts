import { test } from "node:test";
import { strict as assert } from "node:assert";
import { buildHeaders } from "./api";

test("buildHeaders adds Authorization when a token is present", () => {
  const headers = buildHeaders("abc123");
  assert.equal(headers["Authorization"], "Bearer abc123");
  assert.equal(headers["Content-Type"], "application/json");
});

test("buildHeaders omits Authorization without a token", () => {
  const headers = buildHeaders(null);
  assert.equal(headers["Authorization"], undefined);
  assert.equal(headers["Content-Type"], "application/json");
});
