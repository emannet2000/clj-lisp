import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import test, { before } from "node:test";
import { pathToFileURL } from "node:url";
import { prStr } from "../src/data.js";
import { compileFile } from "../src/compiler.js";
import { readOne } from "../src/reader.js";

const root = path.resolve(".");
const stage0Cli = path.join(root, "src/cli.js");
const selfCli = path.join(root, "self/cli.js");
const self2Cli = path.join(root, "self2/cli.js");

function run(cmd, args) {
  return spawnSync(process.execPath, [cmd, ...args], { encoding: "utf8", cwd: root });
}

before(() => {
  const boot = run(stage0Cli, ["compile", "lisp/clj_lisp/cli.cljs", "-o", "self/cli.js", "-p", "lisp"]);
  assert.equal(boot.status, 0, boot.stderr || boot.stdout);
}, { timeout: 180000 });

test("self-hosted eval and examples", () => {
  const sum = run(selfCli, ["eval", "(+ 1 2)"]);
  assert.equal(sum.status, 0, sum.stderr);
  assert.equal(sum.stdout.trim(), "3");
  const fib = run(selfCli, ["run", "examples/fib.cljs"]);
  assert.equal(fib.status, 0, fib.stderr);
  assert.equal(fib.stdout.trim(), "55");
  const buzz = run(selfCli, ["run", "examples/fizzbuzz.cljs"]);
  assert.equal(buzz.status, 0, buzz.stderr);
  assert.match(buzz.stdout, /FizzBuzz/);
  const words = run(selfCli, ["run", "examples/word_count.cljs"]);
  assert.equal(words.status, 0, words.stderr);
  assert.match(words.stdout, /to 2/);
  assert.match(words.stdout, /be 2/);
  const app = run(selfCli, ["run", "examples/src/app/main.cljs"]);
  assert.equal(app.status, 0, app.stderr);
  assert.equal(app.stdout.trim(), "42");
});

test("self-hosted reader matches the bootstrap reader", async () => {
  const self = await import(pathToFileURL(path.join(root, "self/clj_lisp/reader.js")).href);
  const samples = [
    "nil",
    "-0x10",
    "1.5e2",
    "##-Inf",
    "##NaN",
    ":person/name",
    "[1 :a {:b 2}]",
    "{:a 1 :b 2}",
    "#{1 2}",
    '"hi\\n"',
    "#?(:clj 1 :cljs 2)",
    "`map",
    "`if",
    "`[1 ~(+ 1 1)]",
    "#js {:a 1}",
    "\\newline",
    "(defn f [x] (+ x 1))",
  ];
  for (const source of samples) {
    assert.equal(prStr(self.read_one(source)), prStr(readOne(source)), source);
  }
  assert.throws(() => readOne("1/2"), /Ratios are not supported/);
  assert.throws(() => self.read_one("1/2"), /Ratios are not supported/);
});

test("self-hosted compiler matches bootstrap output for fib", async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "clj-lisp-self-"));
  const out = path.join(dir, "fib.js");
  compileFile(path.join(root, "examples/fib.cljs"), out, { outDir: dir });
  const js = fs.readFileSync(out, "utf8");
  const map = fs.readFileSync(out + ".map", "utf8");
  fs.rmSync(out);
  fs.rmSync(out + ".map");
  const self = await import(pathToFileURL(path.join(root, "self/clj_lisp/compiler.js")).href);
  self.compile_file(path.join(root, "examples/fib.cljs"), out, { outDir: dir });
  assert.equal(fs.readFileSync(out, "utf8"), js);
  assert.equal(fs.readFileSync(out + ".map", "utf8"), map);
  assert.equal(self.execute("(+ 1 2)"), 3);
});

test("self-hosted source maps point at the cljs file", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "clj-lisp-boom-"));
  const src = path.join(dir, "boom.cljs");
  fs.writeFileSync(src, '(ns demo.boom)\n\n(defn boom []\n  (throw (js/Error. "boom")))\n\n(boom)\n');
  const compiled = run(selfCli, ["compile", src, "-o", path.join(dir, "boom.js")]);
  assert.equal(compiled.status, 0, compiled.stderr);
  const ran = spawnSync(process.execPath, ["--enable-source-maps", path.join(dir, "boom.js")], { encoding: "utf8" });
  assert.notEqual(ran.status, 0);
  assert.match(ran.stderr, /boom\.cljs:4/);
});

test("self-hosted compiler can compile itself", () => {
  const compiled = run(selfCli, ["compile", "lisp/clj_lisp/cli.cljs", "-o", "self2/cli.js", "-p", "lisp"]);
  assert.equal(compiled.status, 0, compiled.stderr);
  const sum = run(self2Cli, ["eval", "(+ 1 2)"]);
  assert.equal(sum.status, 0, sum.stderr);
  assert.equal(sum.stdout.trim(), "3");
  const fib = run(self2Cli, ["run", "examples/fib.cljs"]);
  assert.equal(fib.status, 0, fib.stderr);
  assert.equal(fib.stdout.trim(), "55");
}, { timeout: 180000 });
