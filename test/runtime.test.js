import assert from "node:assert/strict";
import test from "node:test";
import { equals, prStr } from "../src/data.js";
import { conj, empty, isEmpty, isList, isSeq, list, next, rest, vector } from "../src/runtime.js";

test("equality treats sequential collections as equal", () => {
  assert.equal(equals(vector(1, 2), list(1, 2)), true);
  assert.equal(equals(NaN, NaN), false);
});

test("empty list is a list and not a seq", () => {
  const emptyList = list();
  assert.equal(isList(emptyList), true);
  assert.equal(isSeq(emptyList), false);
  assert.equal(isEmpty(null), false);
  assert.equal(isEmpty(emptyList), true);
});

test("conj, rest, and next follow Clojure", () => {
  assert.equal(prStr(conj(null, 1)), "(1)");
  assert.equal(prStr(conj(vector(1), 2)), "[1 2]");
  assert.equal(prStr(conj(list(1), 2)), "(2 1)");
  assert.equal(prStr(rest(null)), "()");
  assert.equal(next(null), null);
  assert.equal(prStr(empty(vector(1))), "[]");
});
