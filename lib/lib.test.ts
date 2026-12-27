import assert from "node:assert/strict";
import { test } from "node:test";
import { galleryRows } from "./gallery-rows.ts";

const rows = (...ratios: number[]) => galleryRows(ratios, (r) => r);

test("gallery rows keep every photo in order", () => {
  const input = [1.5, 0.67, 1.5, 0.8, 0.67, 1.78, 1.5, 0.75];
  assert.deepEqual(rows(...input).flat(), input);
  assert.deepEqual(rows(), []);
});

test("a leftover portrait joins the row above, a landscape gets its own", () => {
  assert.deepEqual(rows(1.5, 0.67, 0.67), [[1.5, 0.67, 0.67]]);
  assert.deepEqual(rows(1.5, 0.67, 1.5), [[1.5, 0.67], [1.5]]);
  assert.deepEqual(rows(0.67), [[0.67]]);
});
