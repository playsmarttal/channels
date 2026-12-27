import assert from "node:assert/strict";
import { test } from "node:test";
import { adapterFor } from "../src/adapters.ts";

test("known sales channels use a named simulated adapter", async () => {
  const adapter = adapterFor("channel:website");
  assert.equal(adapter.name, "website");
  const result = await adapter.deliver({
    id: "1",
    recipients: "channel:website",
    subject: "stock",
    body: "1",
  });
  assert.equal(result.status, "recorded");
});

test("unknown channels still get a simulated adapter", () => {
  assert.equal(adapterFor("channel:custom").name, "custom");
});
