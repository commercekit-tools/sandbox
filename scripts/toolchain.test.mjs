import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import process from "node:process";
import { test } from "node:test";
import { URL } from "node:url";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");

test("repository and Cloudflare build roots select the same Node 26 toolchain", () => {
  const version = read(".node-version").trim();
  assert.match(version, /^26\.\d+\.\d+$/);
  assert.equal(read("apps/ccv2/.node-version").trim(), version);
  for (const path of ["package.json", "apps/ccv2/package.json"]) {
    const manifest = JSON.parse(read(path));
    assert.equal(manifest.engines.node, `>=${version} <27`);
    assert.equal(manifest.packageManager, "pnpm@12.11.2");
  }
});

test("validation executes on the pinned development runtime", () => {
  assert.equal(process.versions.node, read(".node-version").trim());
});
