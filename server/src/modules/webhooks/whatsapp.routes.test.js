import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import test from "node:test";
import { isDemoLinksTrigger, isValidMetaSignature } from "./whatsapp.routes.js";

test("demo reply matches the configured greeting and current widget greeting", () => {
  assert.equal(
    isDemoLinksTrigger("Hello Orbitex Technologies, I would like to discuss software or digital solutions for my business."),
    true
  );
  assert.equal(
    isDemoLinksTrigger("  HELLO Orbitex Technologies, I would like to discuss a software/website solution for my business.  "),
    true
  );
  assert.equal(isDemoLinksTrigger("Hi, can you show me your products?"), false);
});

test("Meta webhook signature validation rejects missing, malformed, and altered signatures", () => {
  const rawBody = Buffer.from('{"object":"whatsapp_business_account"}');
  const appSecret = "test-app-secret";
  const signature = `sha256=${createHmac("sha256", appSecret).update(rawBody).digest("hex")}`;

  assert.equal(isValidMetaSignature(rawBody, signature, appSecret), true);
  assert.equal(isValidMetaSignature(rawBody, signature, "wrong-secret"), false);
  assert.equal(isValidMetaSignature(Buffer.from("{}"), signature, appSecret), false);
  assert.equal(isValidMetaSignature(rawBody, "malformed", appSecret), false);
});
