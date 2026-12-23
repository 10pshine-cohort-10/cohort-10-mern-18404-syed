import assert from "node:assert/strict";
import test from "node:test";
import { hashPassword, readToken, signToken, verifyPassword } from "../src/utils/auth.js";

test("signed tokens round-trip and reject malformed or modified values", () => {
  const token = signToken("user-123");
  assert.equal(readToken(token), "user-123");
  assert.equal(readToken(token + "tampered"), null);
  assert.equal(readToken("not-a-token"), null);
  assert.equal(readToken("e30.invalid.signature"), null);
});

test("password hashes verify and malformed hashes fail safely", async () => {
  const hash = await hashPassword("correct horse battery");
  assert.equal(await verifyPassword("correct horse battery", hash), true);
  assert.equal(await verifyPassword("wrong password", hash), false);
  assert.equal(await verifyPassword("anything", "malformed"), false);
});
