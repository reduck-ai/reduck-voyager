import assert from "node:assert/strict";
import { test } from "node:test";
import { apiHostFor, transportFor } from "./posthog-transport.ts";

test("the five routed hosts use the proxy", () => {
	for (const host of ["reduck.ai", "blog.reduck.ai", "docs.reduck.ai", "geo.reduck.ai", "voyager.reduck.ai", "Voyager.Reduck.AI"]) {
		assert.equal(transportFor(host), "proxy", host);
	}
});

test("every other host keeps the direct host", () => {
	for (const host of ["www.reduck.ai", "staging.reduck.ai", "localhost", "127.0.0.1", "reduck-ai.github.io", "evilreduck.ai", "voyager.reduck.ai.evil.com", ""]) {
		assert.equal(transportFor(host), "direct", host);
	}
});

test("api host follows the transport", () => {
	assert.equal(apiHostFor("proxy"), "/_m");
	assert.equal(apiHostFor("direct"), "https://eu.i.posthog.com");
});
