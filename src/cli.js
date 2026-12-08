#!/usr/bin/env node
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import readline from "node:readline";
import { pathToFileURL } from "node:url";
import { prStr } from "./data.js";
import { EOF, Reader } from "./reader.js";
import { compileFile, createEnv, execute } from "./compiler.js";

function usage() {
  return `clj-lisp — compile a ClojureScript-style Lisp to JavaScript

Usage
  clj-lisp compile <file.cljs> -o <file.js> [-p <src-dir>]
  clj-lisp run <file.cljs> [-p <src-dir>]
  clj-lisp repl
  clj-lisp eval <code>
  clj-lisp eval                 read code from stdin

-p, --src     directory searched for namespaces (app.util → app/util.cljs)
-o, --output  file to write
`;
}

function parseArgs(argv) {
  const parsed = { help: false, output: null, src: [], rest: [] };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "-h" || arg === "--help") parsed.help = true;
    else if (arg === "-o" || arg === "--output") parsed.output = argv[++i];
    else if (arg === "-p" || arg === "--src") parsed.src.push(argv[++i]);
    else parsed.rest.push(arg);
  }
  return parsed;
}

function fail(error) {
  if (error && error.located) console.error(error.message);
  else if (error && error.stack) console.error(error.stack);
  else console.error(error && error.message ? error.message : error);
  process.exitCode = 1;
}

function sourcePaths(parsed, file) {
  const paths = [...parsed.src, process.cwd()];
  if (file) paths.unshift(path.dirname(path.resolve(file)));
  return paths;
}

async function runFile(file, parsed) {
  if (typeof process.setSourceMapsEnabled === "function") process.setSourceMapsEnabled(true);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "clj-lisp-"));
  const output = path.join(dir, "program.js");
  compileFile(file, output, { outDir: dir, sourcePaths: sourcePaths(parsed, file) });
  await import(pathToFileURL(output).href);
}

function readAllStdin() {
  return fs.readFileSync(0, "utf8");
}

function repl() {
  const env = createEnv({ mode: "eval" });
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout, prompt: "user=> " });
  let buffer = "";
  const prompt = () => {
    rl.setPrompt(buffer ? "... " : `${env.ns}=> `);
    rl.prompt();
  };
  rl.on("line", (line) => {
    buffer += (buffer ? "\n" : "") + line;
    if (buffer.trim() === "") {
      buffer = "";
      prompt();
      return;
    }
    if (!formComplete(buffer, env)) {
      prompt();
      return;
    }
    try {
      const value = execute(buffer, { env });
      console.log(prStr(value));
    } catch (error) {
      console.error(error.message);
    }
    buffer = "";
    prompt();
  });
  rl.on("close", () => process.exit(0));
  prompt();
}

function formComplete(source, resolver) {
  try {
    const reader = new Reader(source, resolver);
    for (;;) {
      if (reader.read() === EOF) return true;
    }
  } catch (error) {
    return !String(error.message).includes("EOF while reading");
  }
}

const [command, ...argv] = process.argv.slice(2);
const parsed = parseArgs(argv);

if (!command || parsed.help || command === "help") {
  process.stdout.write(usage());
} else if (command === "compile") {
  const file = parsed.rest[0];
  if (!file || !parsed.output) {
    fail(new Error("compile requires a source file and -o output.js"));
  } else {
    try {
      compileFile(file, parsed.output, { sourcePaths: sourcePaths(parsed, file) });
    } catch (error) {
      fail(error);
    }
  }
} else if (command === "run") {
  const file = parsed.rest[0];
  if (!file) fail(new Error("run requires a source file"));
  else {
    try {
      await runFile(file, parsed);
    } catch (error) {
      fail(error);
    }
  }
} else if (command === "eval") {
  try {
    const source = parsed.rest.length ? parsed.rest.join(" ") : readAllStdin();
    console.log(prStr(execute(source, { sourcePaths: sourcePaths(parsed) })));
  } catch (error) {
    fail(error);
  }
} else if (command === "repl") {
  repl();
} else {
  fail(new Error("Unknown command: " + command + "\n\n" + usage()));
}
