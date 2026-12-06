/**
 * Node's coverage only reports modules that were loaded. Loading every built src/ module here
 * makes a file no test imports show up as uncovered, so the 80% line threshold
 * (`npm run coverage`) covers the whole source tree. Run `npm run build` first.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

// compiled to .test-build/test/sources.test.js
const root = path.resolve(__dirname, "..", "..");

test("every src/ module is built and loaded, so it is counted by the coverage report", () => {
  const sources = fs
    // fixed directory of this repository, not user input
    .readdirSync(path.join(root, "src"), { recursive: true, encoding: "utf8" }) // nosemgrep
    .filter((f) => f.endsWith(".ts") && !f.endsWith(".d.ts"));
  assert.ok(sources.length > 0);
  for (const source of sources) {
    // `source` comes from the src/ listing above, so `built` is a file under this repository's dist/
    const built = path.join(root, "dist", source.replace(/\.ts$/, ".js")); // nosemgrep
    assert.ok(fs.existsSync(built), `${built} not found. Run \`npm run build\` first.`);
    // dist/index.js only parses argv when it is the main module, so loading it has no side effects
    // eslint-disable-next-line @typescript-eslint/no-require-imports, security/detect-non-literal-require -- path built from src/ listing
    require(built); // nosemgrep
  }
});
