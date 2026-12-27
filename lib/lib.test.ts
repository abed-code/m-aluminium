import assert from "node:assert/strict";
import { test } from "node:test";
import { galleryRows } from "./gallery-rows.ts";
import { quoteSchema } from "./quote-schema.ts";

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

const quote = {
  name: "Test Person",
  phone: "+972 50-123-4567",
  email: "",
  service: "windows",
  message: "Six windows for a house",
};
const firstError = (change: object) =>
  quoteSchema.safeParse({ ...quote, ...change }).error?.issues[0].message;

test("quote form accepts valid input, with or without email", () => {
  assert.equal(firstError({}), undefined);
  assert.equal(firstError({ email: "a@b.co" }), undefined);
  assert.equal(firstError({ phone: "٠٥٠١٢٣٤٥٦٧" }), undefined);
});

test("quote form reports the field that is wrong", () => {
  assert.equal(firstError({ name: " " }), "name");
  assert.equal(firstError({ phone: "12 34" }), "phone");
  assert.equal(firstError({ phone: "-------" }), "phone");
  assert.equal(firstError({ email: "nope" }), "email");
  assert.equal(firstError({ service: "" }), "service");
  assert.equal(firstError({ message: "short" }), "message");
});
