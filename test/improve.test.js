import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { EMPTY_VECTOR, equals, prStr } from "../src/data.js";
import { compileFile, execute } from "../src/compiler.js";
import * as rt from "../src/runtime.js";

function ev(source) {
  return execute(source);
}

test("compile errors name the file, line, and form", () => {
  assert.throws(
    () => ev("(defn bad []\n(inc (recur)))"),
    (err) => {
      assert.match(err.message, /<repl>:2:/);
      assert.match(err.message, /tail position/);
      assert.match(err.message, /\(recur\)/);
      return true;
    },
  );
  assert.throws(
    () => ev("(defn bad []\n  missing)"),
    (err) => {
      assert.match(err.message, /<repl>:/);
      assert.match(err.message, /Unable to resolve symbol: missing/);
      return true;
    },
  );
  assert.throws(
    () => ev("(defn 1)"),
    (err) => {
      assert.match(err.message, /<repl>:1:/);
      assert.match(err.message, /defn name must be a symbol/);
      assert.match(err.message, /\(defn 1\)/);
      return true;
    },
  );

  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "clj-lisp-loc-"));
  const src = path.join(dir, "bad.cljs");
  fs.writeFileSync(src, "(defn bad []\n  (inc (recur)))\n");
  assert.throws(
    () => compileFile(src, path.join(dir, "bad.js"), { outDir: dir }),
    (err) => {
      assert.match(err.message, /bad\.cljs:2:/);
      assert.match(err.message, /tail position/);
      assert.match(err.message, /\(recur\)/);
      return true;
    },
  );
});

test("emitted javascript carries a source map back to the cljs file", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "clj-lisp-map-"));
  const src = path.join(dir, "boom.cljs");
  fs.writeFileSync(src, '(ns demo.boom)\n\n(defn boom []\n  (throw (js/Error. "boom")))\n\n(boom)\n');
  const js = path.join(dir, "boom.js");
  compileFile(src, js, { outDir: dir, sourcePaths: [dir] });
  const jsText = fs.readFileSync(js, "utf8");
  assert.equal(jsText.includes("\uE000"), false);
  assert.match(jsText, /sourceMappingURL=boom\.js\.map/);
  const map = JSON.parse(fs.readFileSync(js + ".map", "utf8"));
  assert.equal(map.version, 3);
  assert.equal(map.file, "boom.js");
  assert.match(map.sources[0], /boom\.cljs$/);
  assert.match(map.sourcesContent[0], /throw/);
  assert.ok(map.mappings.length > 0);

  const ran = spawnSync(process.execPath, ["--enable-source-maps", js], { encoding: "utf8" });
  assert.notEqual(ran.status, 0);
  assert.match(ran.stderr, /boom\.cljs:4/);

  const cli = path.resolve("src/cli.js");
  const viaRun = spawnSync(process.execPath, [cli, "run", src], { encoding: "utf8" });
  assert.notEqual(viaRun.status, 0);
  assert.match(viaRun.stderr, /boom\.cljs:4/);

  fs.mkdirSync(path.join(dir, "app"));
  fs.writeFileSync(path.join(dir, "app", "util.cljs"), "(ns app.util)\n(defn triple [n]\n  (* n 3))\n");
  fs.writeFileSync(
    path.join(dir, "app", "main.cljs"),
    "(ns app.main (:require [app.util :as util]))\n(println (util/triple 4))\n",
  );
  const mainJs = path.join(dir, "main.js");
  compileFile(path.join(dir, "app", "main.cljs"), mainJs, { outDir: dir, sourcePaths: [dir] });
  const utilJs = path.join(dir, "app", "util.js");
  assert.equal(fs.readFileSync(utilJs, "utf8").includes("\uE000"), false);
  const utilMap = JSON.parse(fs.readFileSync(utilJs + ".map", "utf8"));
  assert.match(utilMap.sources[0], /util\.cljs$/);
  assert.match(utilMap.sourcesContent[0], /triple/);
  const mainRan = spawnSync(process.execPath, ["--enable-source-maps", mainJs], { encoding: "utf8" });
  assert.equal(mainRan.status, 0, mainRan.stderr);
  assert.equal(mainRan.stdout.trim(), "12");
});

test("javascript values are seqable and convertible", () => {
  assert.equal(ev('(count (seq #js {"b" 1 "a" 2}))'), 2);
  assert.equal(ev('(get #js {"a" 1} "a")'), 1);
  assert.equal(ev('(contains? #js {"a" 1} "b")'), false);
  assert.equal(ev('(reduce (fn [n pair] (+ n (second pair))) 0 #js {"a" 1 "b" 2})'), 3);
  assert.deepEqual(ev("(clj->js {:a {:b 1} :c [2]})"), { a: { b: 1 }, c: [2] });
  assert.equal(prStr(ev("(js->clj #js {:a {:b 1}} {:keywordize-keys true})")), "{:a {:b 1}}");
  assert.equal(prStr(ev("(js->clj #js {:a 1})")), '{"a" 1}');
  const set = ev("(clj->js #{1})");
  assert.ok(set instanceof Set);
  assert.equal(set.has(1), true);
  const info = ev('(ex-info "boom" {:a 1})');
  assert.equal(info.message, "boom");
  assert.equal(info.name, "ExceptionInfo");
  assert.equal(prStr(ev('(ex-data (ex-info "boom" {:a 1}))')), "{:a 1}");
  assert.equal(ev('(ex-data (js/Error. "x"))'), null);
  assert.equal(ev('(re-find #"a+" "xxaaa")'), "aaa");
  assert.equal(prStr(ev('(re-find #"(a+)(b+)" "xxaaabb")')), '["aaabb" "aaa" "bb"]');
  assert.equal(ev('(re-matches #"a+" "aaa")'), "aaa");
  assert.equal(ev('(re-matches #"a+" "baaa")'), null);
  assert.equal(prStr(ev('(vec (re-seq #"a+" "a ba aa"))')), '["a" "a" "aa"]');

  const entries = rt.seq(new Map([["a", 1]]));
  assert.equal(rt.first(rt.first(entries)), "a");
  assert.equal(rt.second(rt.first(entries)), 1);
  assert.equal(rt.count(new Set([1, 2, 2])), 2);
  assert.equal(rt.get(new Set([1]), 1), 1);
  assert.equal(rt.contains({ a: 1 }, "a"), true);
  assert.equal(rt.reduce((n, x) => n + x, 0, new Set([1, 2, 3])), 6);
  const plain = new Error("x");
  plain.data = { a: 1 };
  assert.equal(rt.exData(plain), null);
  assert.throws(() => rt.seq(new Date()), /ISeq/);
  assert.throws(() => rt.seq(/a/), /ISeq/);
});

test("persistent vectors and chunked sequences", () => {
  let v = EMPTY_VECTOR;
  for (let i = 0; i < 1057; i++) v = v.conj(i);
  assert.equal(v.count, 1057);
  assert.equal(v.nth(0), 0);
  assert.equal(v.nth(31), 31);
  assert.equal(v.nth(32), 32);
  assert.equal(v.nth(1023), 1023);
  assert.equal(v.nth(1024), 1024);
  assert.equal(v.nth(1056), 1056);
  const popped = v.pop();
  assert.equal(popped.count, 1056);
  assert.equal(popped.nth(1055), 1055);
  assert.equal(v.nth(1056), 1056);
  const changed = v.assocN(0, -1);
  assert.equal(v.nth(0), 0);
  assert.equal(changed.nth(0), -1);
  assert.equal(changed.nth(1056), 1056);
  assert.notEqual(v.root, changed.root);
  const tailChanged = v.assocN(1056, -2);
  assert.equal(v.root, tailChanged.root);
  assert.equal(v.nth(1056), 1056);
  assert.equal(tailChanged.nth(1056), -2);
  const grown = v.conj(1057);
  assert.equal(v.count, 1057);
  assert.equal(grown.nth(1057), 1057);
  const mid = v.assocN(1000, -5);
  assert.equal(v.nth(1000), 1000);
  assert.equal(mid.nth(1000), -5);
  assert.equal(mid.nth(1056), 1056);
  let shrunk = v;
  for (let i = 0; i < 1057; i++) shrunk = shrunk.pop();
  assert.equal(shrunk.count, 0);
  assert.equal(v.count, 1057);
  assert.throws(() => EMPTY_VECTOR.pop(), /empty vector/);
  assert.throws(() => v.assocN(2000, 1), /out of bounds/);

  assert.equal(ev("(count (map inc (range 100)))"), 100);
  assert.equal(ev("(count (filter even? (range 1000)))"), 500);
  assert.equal(ev("(nth (vec (range 200)) 199)"), 199);
  assert.equal(ev("(peek (pop (conj (vec (range 40)) :end)))"), 39);
  assert.equal(prStr(ev("(vec (range 5))")), "[0 1 2 3 4]");
  assert.equal(ev("(= (vec (range 64)) (range 64))"), true);
  assert.equal(prStr(ev("(subvec (vec (range 10)) 2 5)")), "[2 3 4]");
  assert.equal(prStr(ev("(vec (range 5 0 -1))")), "[5 4 3 2 1]");
  assert.equal(ev("(reduce + 0 (range 100))"), 4950);
  assert.equal(equals(rt.vec(rt.range(33)), rt.vec(rt.range(33))), true);

  const chunk = rt.seq(rt.range(100));
  assert.equal(chunk.chunk.length, 32);
  assert.equal(chunk.more.realized, false);
  rt.nth(rt.range(100), 10);
  assert.equal(chunk.more.realized, false);
  const mapped = rt.seq(rt.map(rt.inc, rt.range(100)));
  assert.equal(mapped.chunk.length, 32);
  assert.equal(rt.first(mapped), 1);
});
