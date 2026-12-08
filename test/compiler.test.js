import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { prStr } from "../src/data.js";
import { compileFile, execute, transpile } from "../src/compiler.js";

function ev(source) {
  return execute(source);
}

function show(source) {
  return prStr(ev(source));
}

test("arithmetic, truth, and collections", () => {
  assert.equal(ev("(+ 1 2 3)"), 6);
  assert.equal(ev("(- 5 2)"), 3);
  assert.equal(ev("(/ 1 2)"), 0.5);
  assert.equal(ev("(if [] 1 2)"), 1);
  assert.equal(ev("(if nil 1 2)"), 2);
  assert.equal(ev("(if false 1 2)"), 2);
  assert.equal(ev("(if 0 1 2)"), 1);
  assert.equal(ev("(if '() 1 2)"), 1);
  assert.equal(ev("(empty? nil)"), false);
  assert.equal(ev("(empty? '())"), true);
  assert.equal(ev("(seq? '())"), false);
  assert.equal(ev("(list? '())"), true);
  assert.equal(ev("(= [1 2] '(1 2))"), true);
  assert.equal(ev("(= [1 2] #{1 2})"), false);
  assert.equal(ev("(contains? [10 20] 1)"), true);
  assert.equal(ev("(contains? [10 20] 10)"), false);
  assert.equal(show("(conj nil 1)"), "(1)");
  assert.equal(show("(conj [1] 2)"), "[1 2]");
  assert.equal(show("(rest nil)"), "()");
  assert.equal(ev("(next nil)"), null);
});

test("let, loop, destructuring, and closures", () => {
  assert.equal(ev("(let [a 1 b (+ a 2)] b)"), 3);
  assert.equal(
    show('(let [[a b & more] [1 2 3 4]\n      {:keys [name] :or {name "anon"}} {:age 1}]\n  [a b (vec more) name])'),
    '[1 2 [3 4] "anon"]',
  );
  assert.equal(
    ev("(loop [n 5 acc 1] (if (zero? n) acc (recur (dec n) (* acc n))))"),
    120,
  );
  assert.equal(
    ev("(loop [[a & more] [1 2 3] acc 0] (if a (recur more (+ acc a)) acc))"),
    6,
  );
  assert.equal(ev("(defn adder [n] (fn [m] (+ n m))) ((adder 3) 4)"), 7);
  assert.equal(ev("(defn greet ([] (greet \"world\")) ([name] (str \"Hello, \" name))) (greet)"), "Hello, world");
  assert.throws(() => ev("(defn bad [n] (inc (recur n)))"), /tail position/);
  assert.throws(() => ev("(fn [a] (recur a a))"), /recur/);
});

test("macros, syntax-quote, and threading", () => {
  assert.equal(ev("(= '(1 2) (list 1 2))"), true);
  assert.equal(ev("(= `(1 2) '(1 2))"), true);
  assert.equal(show("`[1 ~(+ 1 1)]"), "[1 2]");
  assert.equal(ev("(= `map 'cljs.core/map)"), true);
  assert.equal(ev("(= `if 'if)"), true);
  assert.equal(ev("(not= `g# `g#)"), true);
  assert.equal(ev("(let [x `g#] (= x x))"), true);
  assert.equal(ev("(#(+ % 2) 3)"), 5);
  assert.equal(ev("(-> 1 inc (* 2))"), 4);
  assert.equal(show("(->> [1 2 3 4] (map inc) (filter odd?) vec)"), "[3 5]");
  assert.equal(ev("(some-> {:a {:b 1}} :a :b)"), 1);
  assert.equal(ev("(some-> nil inc)"), null);
  assert.equal(ev("(cond-> 1 true inc false (* 10) true (* 3))"), 6);
  assert.equal(ev("(cond->> 5 true (- 1))"), -4);
  assert.equal(ev("(case 2 1 :a 2 :b :c)"), keywordName());
  assert.equal(show("(condp = 2 1 :a 2 :b :no)"), ":b");
  assert.equal(ev("(and 1 2 3)"), 3);
  assert.equal(ev("(and 1 false 3)"), false);
  assert.equal(ev("(or nil false 4)"), 4);
  assert.equal(
    ev(`(defmacro unless [test then else] \`(if ~test ~else ~then))
        (unless false :then :else)`),
    ev(":then"),
  );
  assert.equal(ev("(defmacro infix [a op b] `(~op ~a ~b)) (infix 1 + 2)"), 3);
  assert.equal(show("(defmacro twice [x] `(let [x# ~x] [x# x#])) (twice (+ 1 1))"), "[2 2]");
  assert.throws(() => ev("~x"), /unquote/);
});

function keywordName() {
  return ev(":b");
}

test("javascript interop, atoms, lazy sequences, and namespaces", () => {
  assert.equal(ev('(.toUpperCase "hi")'), "HI");
  assert.equal(ev("(.-PI js/Math)"), Math.PI);
  assert.equal(ev("(aget #js [10 20 30] 1)"), 20);
  assert.equal(ev('(instance? js/Error (js/Error. "x"))'), true);
  assert.equal(ev("(let [o #js {:a 1}] (set! (.-a o) 2) (.-a o))"), 2);
  assert.throws(() => ev("(let [a 1] (set! a 2))"), /local/);
  assert.equal(ev("(let [a (atom 1)] (swap! a + 2) @a)"), 3);
  assert.equal(show("(defn countdown [n] (lazy-seq (when (pos? n) (cons n (countdown (dec n)))))) (vec (take 3 (countdown 5)))"), "[5 4 3]");
  assert.equal(show("(let [d (delay :ready)] [(realized? d) (force d) (force d) (realized? d)])"), "[false :ready :ready true]");
  assert.equal(ev("(ns user (:require [clojure.string :as str])) (str/upper-case \"hi\")"), "HI");
  assert.equal(show("(ns user (:require [clojure.set :as set])) (set/union #{1 2} #{2 3})"), "#{1 2 3}");
  assert.equal(ev("(:a {:a 1} :missing)"), 1);
  assert.equal(ev("(:b {} :missing)"), ev(":missing"));
  assert.equal(ev("([10 20] 1)"), 20);
  assert.equal(ev("(str \\a)"), "a");
  assert.equal(ev("(and (pos? 1) (loop [n 0] (or (>= n 3) (recur (inc n)))))"), true);
});

test("private defs are not exported and user namespaces compile", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "clj-lisp-test-"));
  const out = path.join(dir, "main.js");
  const result = transpile('(defn- hidden [] 1)\n(defn shown [] 2)\n', {
    outputFile: out,
    outDir: dir,
  });
  assert.match(result.code, /as shown/);
  assert.doesNotMatch(result.code, /as hidden/);
  fs.mkdirSync(path.join(dir, "app"), { recursive: true });
  fs.writeFileSync(
    path.join(dir, "app", "util.cljs"),
    "(ns app.util)\n(defn triple [n] (* n 3))\n(defmacro times [n expr] `(map (fn [~'i] ~expr) (range ~n)))\n",
  );
  fs.writeFileSync(
    path.join(dir, "app", "main.cljs"),
    "(ns app.main (:require [app.util :as util :refer [triple times]]))\n(println (triple 4))\n(println (vec (times 3 (* i i))))\n",
  );
  compileFile(path.join(dir, "app", "main.cljs"), path.join(dir, "out.js"), {
    outDir: dir,
    sourcePaths: [dir],
  });
  const ran = spawnSync(process.execPath, [path.join(dir, "out.js")], { encoding: "utf8" });
  assert.equal(ran.status, 0, ran.stderr);
  assert.equal(ran.stdout, "12\n[0 1 4]\n");
});

test("examples run", () => {
  const cli = path.resolve("src/cli.js");
  const fib = spawnSync(process.execPath, [cli, "run", "examples/fib.cljs"], { encoding: "utf8" });
  assert.equal(fib.status, 0, fib.stderr);
  assert.equal(fib.stdout.trim(), "55");
  const words = spawnSync(process.execPath, [cli, "run", "examples/word_count.cljs"], { encoding: "utf8" });
  assert.equal(words.status, 0, words.stderr);
  assert.match(words.stdout, /to 2/);
  assert.match(words.stdout, /be 2/);
  const app = spawnSync(process.execPath, [cli, "run", "examples/src/app/main.cljs"], { encoding: "utf8" });
  assert.equal(app.status, 0, app.stderr);
  assert.equal(app.stdout.trim(), "42");
  const buzz = spawnSync(process.execPath, [cli, "run", "examples/fizzbuzz.cljs"], { encoding: "utf8" });
  assert.equal(buzz.status, 0, buzz.stderr);
  assert.match(buzz.stdout, /FizzBuzz/);
  const inline = spawnSync(process.execPath, [cli, "eval", "(+ 1 2)"], { encoding: "utf8" });
  assert.equal(inline.stdout.trim(), "3");
});
