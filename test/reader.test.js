import assert from "node:assert/strict";
import test from "node:test";
import { prStr } from "../src/data.js";
import { readOne, readString } from "../src/reader.js";

test("reads literals", () => {
  assert.equal(readOne("nil"), null);
  assert.equal(readOne("-0x10"), -16);
  assert.equal(readOne("0x10"), 16);
  assert.equal(readOne("1.5e2"), 150);
  assert.equal(prStr(readOne(":person/name")), ":person/name");
  assert.equal(prStr(readOne("[1 :a]")), "[1 :a]");
  assert.equal(prStr(readOne("{:a 1}")), "{:a 1}");
  assert.equal(prStr(readOne("#{1}")), "#{1}");
  assert.equal(readOne('"hi\\n"'), "hi\n");
  assert.equal(readOne("#?(:clj 1 :cljs 2)"), 2);
  assert.equal(readOne("#?(:clj 1 :default 3)"), 3);
  assert.equal(readOne('#"\\s+"').test("a b"), true);
});

test("rejects ratios", () => {
  assert.throws(() => readOne("1/2"), /Ratios are not supported/);
});

test("syntax-quote qualifies core names and leaves specials alone", () => {
  assert.equal(prStr(readOne("`map")), "(quote cljs.core/map)");
  assert.equal(prStr(readOne("`if")), "(quote if)");
  const forms = readString("`[1 ~(+ 1 1)]");
  assert.equal(forms.length, 1);
});
