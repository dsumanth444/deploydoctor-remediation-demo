import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const settings = JSON.parse(
  readFileSync("settings.json", "utf8")
);

assert.equal(
  settings.retryLimit,
  3,
  "retryLimit must be 3"
);

console.log("Configuration validation passed");
