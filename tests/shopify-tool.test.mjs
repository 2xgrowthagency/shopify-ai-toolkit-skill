import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { fileURLToPath } from "node:url";

const scripts = new URL("../scripts/", import.meta.url);
const launcher = fileURLToPath(new URL("shopify-tool.sh", scripts));
const cart = 'query { cart(id: "sample") { id } }';
const installation = "query { currentAppInstallation { id } }";

for (const [skill, searchScript, valid, invalid] of [
  ["storefront", "storefront_search_docs.mjs", cart, installation],
  ["admin", "search_docs.mjs", installation, cart],
]) {
  test(`${skill} search forwards the query to its own script`, () => {
    // Intercept Node in the shell so the search never reaches the network.
    const stub = 'node() { printf "%s\\n" "$@"; }; source "$@"';
    const result = spawnSync("bash", [
      "-c", stub, "test", launcher, skill, "search", "sample query",
    ], { encoding: "utf8" });
    assert.equal(result.status, 0, result.stderr);
    const expected = fileURLToPath(new URL(searchScript, scripts));
    assert.equal(result.stdout, `${expected}\nsample query\n`);
  });

  test(`${skill} validates against its own bundled schema`, () => {
    for (const [query, status] of [[valid, 0], [invalid, 1]]) {
      const result = spawnSync("bash", [launcher, skill, "validate", "--code", query], {
        encoding: "utf8",
      });
      assert.equal(result.status, status, result.stderr || result.stdout);
      assert.equal(JSON.parse(result.stdout).success, status === 0);
    }
  });
}
