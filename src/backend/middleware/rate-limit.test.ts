import assert from "node:assert/strict";
import { test } from "node:test";

import { limitLogin, limitBlogCreation } from "./rate-limit.middleware.ts";

test("login allows five requests per normalized email and resets after one minute", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: 1000 });
  const login = () => limitLogin("test@example.com");
  for (let i = 0; i < 5; i++) assert.equal(login(), null);
  const blocked = limitLogin(" TEST@example.com ");
  assert.ok(blocked);
  assert.equal(blocked.status, 429);
  assert.equal(blocked.headers.get("Retry-After"), "60");
  assert.deepEqual(await blocked.json(), { error: "Too many requests. Try again in 60 seconds." });
  assert.equal(limitLogin("other@example.com"), null);
  t.mock.timers.tick(59_500);
  assert.equal(login()?.headers.get("Retry-After"), "1");
  t.mock.timers.tick(500);
  assert.equal(login(), null);
});

test("blog creation allows ten requests per user", () => {
  for (let i = 0; i < 10; i++) assert.equal(limitBlogCreation("author"), null);
  assert.equal(limitBlogCreation("author")?.status, 429);
  assert.equal(limitBlogCreation("other"), null);
});
