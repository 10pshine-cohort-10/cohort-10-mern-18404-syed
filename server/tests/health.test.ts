import assert from "node:assert/strict";
import { once } from "node:events";
import test from "node:test";
import { app } from "../src/app.js";

async function startTestServer() {
  const server = app.listen(0);
  await once(server, "listening");

  const address = server.address();
  assert.ok(address && typeof address !== "string");

  return {
    url: `http://127.0.0.1:${address.port}`,
    close: () =>
      new Promise<void>((resolve, reject) => {
        server.close((error) => {
          if (error) {
            reject(error);
            return;
          }

          resolve();
        });
      }),
  };
}

test("GET /api/health returns the API health status", async (t) => {
  const server = await startTestServer();
  t.after(server.close);

  const response = await fetch(`${server.url}/api/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    success: true,
    message: "Notes App API is running!",
  });
});

test("unknown routes return a consistent 404 response", async (t) => {
  const server = await startTestServer();
  t.after(server.close);

  const response = await fetch(`${server.url}/api/missing`);
  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), {
    success: false,
    message: "Route GET /api/missing not found.",
  });
});

test("malformed JSON requests return a client error", async (t) => {
  const server = await startTestServer();
  t.after(server.close);

  const response = await fetch(`${server.url}/api/health`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: "{",
  });

  assert.equal(response.status, 400);
  const body = await response.json() as { success: boolean; message: string };
  assert.equal(body.success, false);
  assert.ok(body.message.length > 0);
});
