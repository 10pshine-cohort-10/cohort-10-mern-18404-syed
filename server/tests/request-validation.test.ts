import assert from "node:assert/strict";
import test from "node:test";
import { HttpError } from "../src/utils/HttpError.js";
import {
  validateCreateNoteBody,
  validateLoginBody,
  validateSignupBody,
  validateUpdateNoteBody,
} from "../src/validation/requestValidation.js";

function expectBadRequest(operation: () => unknown): void {
  assert.throws(operation, (error: unknown) => error instanceof HttpError && error.statusCode === 400);
}

test("signup validates and normalizes bounded input", () => {
  assert.deepEqual(validateSignupBody({ email: " User@Example.com ", password: "password123", name: " Abdullah " }), {
    email: "user@example.com",
    password: "password123",
    name: "Abdullah",
  });
  expectBadRequest(() => validateSignupBody({ email: "x".repeat(192) + "@a.com", password: "password123", name: "A" }));
  expectBadRequest(() => validateSignupBody({ email: { toString: null }, password: "password123", name: "A" }));
  expectBadRequest(() => validateSignupBody({ email: "a@b.com", password: "password123", name: " " }));
  expectBadRequest(() => validateSignupBody({ email: "a@b.com", password: "short", name: "A" }));
});

test("login rejects non-string and oversized email values", () => {
  expectBadRequest(() => validateLoginBody({ email: { toString: null }, password: "password123" }));
  expectBadRequest(() => validateLoginBody({ email: "x".repeat(192) + "@a.com", password: "password123" }));
});

test("create note validates all persisted fields and defaults category", () => {
  assert.deepEqual(validateCreateNoteBody({ title: " Note ", content: "body" }), {
    title: "Note",
    content: "body",
    category: "General",
  });
  expectBadRequest(() => validateCreateNoteBody({ title: " ", content: "" }));
  expectBadRequest(() => validateCreateNoteBody({ title: "x".repeat(192), content: "" }));
  expectBadRequest(() => validateCreateNoteBody({ title: "A", content: "B", category: 123 }));
  expectBadRequest(() => validateCreateNoteBody({ title: "A", content: "B", ownerId: "other-user" }));
  expectBadRequest(() => validateCreateNoteBody({ title: "A", content: "x".repeat(65536) }));
});

test("patch allows partial editable updates and rejects protected or invalid fields", () => {
  assert.deepEqual(validateUpdateNoteBody({ favorite: true }), { favorite: true });
  assert.deepEqual(validateUpdateNoteBody({ archived: false }), { archived: false });
  assert.deepEqual(validateUpdateNoteBody({ title: " Updated " }), { title: "Updated" });
  expectBadRequest(() => validateUpdateNoteBody({}));
  expectBadRequest(() => validateUpdateNoteBody({ title: " " }));
  expectBadRequest(() => validateUpdateNoteBody({ favorite: "true" }));
  expectBadRequest(() => validateUpdateNoteBody({ ownerId: "attacker" }));
  expectBadRequest(() => validateUpdateNoteBody({ id: "another-note" }));
  expectBadRequest(() => validateUpdateNoteBody({ updatedAt: "2026-01-01" }));
});
