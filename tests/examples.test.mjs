// Every bundled example must run cleanly in the subset preview and print
// exactly its expectedOutput. If an example ever uses syntax outside the
// verified subset, this test fails instead of the playground faking it.
import test from "node:test";
import assert from "node:assert/strict";

import { runZepa, EXAMPLES } from "../assets/zepa-eval.mjs";

test("there are exactly 18 examples with unique ids and EN/MM titles/descriptions", () => {
  assert.equal(EXAMPLES.length, 18);
  assert.equal(new Set(EXAMPLES.map((e) => e.id)).size, 18);
  for (const example of EXAMPLES) {
    assert.ok(example.titleEn.length > 0, `${example.id} needs titleEn`);
    assert.ok(example.titleMm.length > 0, `${example.id} needs titleMm`);
    assert.ok(example.descriptionEn.length > 0, `${example.id} needs descriptionEn`);
    assert.ok(example.descriptionMm.length > 0, `${example.id} needs descriptionMm`);
    assert.ok(example.source.trim().length > 0, `${example.id} needs source`);
    assert.ok(Array.isArray(example.expectedOutput), `${example.id} needs expectedOutput`);
  }
});

for (const example of EXAMPLES) {
  test(`example "${example.id}" prints its exact expected output`, () => {
    const result = runZepa(example.source);
    assert.equal(result.error, null, JSON.stringify(result.error));
    assert.deepEqual(result.output, example.expectedOutput);
  });
}
