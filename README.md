# clj-lisp

A ClojureScript-style Lisp that reads Clojure-like source and transpiles it to JavaScript. It is a small compiler and runtime, not the official ClojureScript compiler.

Programs use immutable lists, vectors, maps, and sets, with `nil` and `false` as the only false values. Macros expand at compile time. The generated code is an ES module that imports the runtime.

## Requirements

Node.js 18 or newer.

## Use

```bash
node src/cli.js eval "(+ 1 2)"
node src/cli.js run examples/fib.cljs
node src/cli.js compile examples/fib.cljs -o out/fib.js
node src/cli.js repl
```

`compile` writes one module. `run` compiles into a temporary directory and executes it, so `ns` and `:require` work. `eval` compiles and runs a string in this process. `repl` keeps the vars from earlier entries.

Install the command locally with `npm link` if you want `clj-lisp` on your path. The package binary is `src/cli.js`.

Namespaces are files. `app.util` is loaded from `app/util.cljs` (or `app/util.cljc`) on a source path. The entry file's own namespace is used to infer that path: `src/app/main.cljs` with `(ns app.main ...)` searches `src/`. Extra roots go with `-p`.

```bash
node src/cli.js run examples/src/app/main.cljs
```

```clojure
(ns app.main
  (:require [app.util :as util]
            [clojure.string :as str]))

(defn shout [text]
  (str/upper-case (str text "!")))
```

`clojure.string` and `clojure.set` (and the `cljs.*` aliases) are built into the runtime. Other namespaces are compiled depth-first. A circular require is an error.

## Language

Bindings, functions, and macros follow Clojure's shape:

```clojure
(defn fib [n]
  (loop [i 0 a 0 b 1]
    (if (= i n)
      a
      (recur (inc i) b (+ a b)))))

(defmacro unless [test then else]
  `(if ~test ~else ~then))
```

Supported pieces:

- Reader syntax for strings, characters, keywords, symbols, numbers, lists, vectors, maps, sets, comments, quote, syntax-quote, unquote, `#()`, `#_`, `#'`, `#""` regexes, `##Inf`, `##NaN`, `#js`, and `#?(:cljs ...)` / `:default`. A `:clj` branch is skipped when a `:cljs` or `:default` branch is present.
- Special forms: `def`, `if`, `do`, `quote`, `fn*`, `let*`, `loop*`, `recur`, `throw`, `try`, `new`, `set!`, `.`, `var`, `ns`, `defmacro`.
- Core macros such as `defn`, `fn`, `let`, `loop`, `when`, `cond`, `and`, `or`, threading macros, `for`, `doseq`, `lazy-seq`, and `delay`. Destructuring supports vector `&` and `:as`, and map `:keys`, `:strs`, `:syms`, namespaced keys, `:or`, and `:as`.
- `loop` / `recur` and function `recur` in tail position. `recur` anywhere else is a compile error. Variadic `recur` passes the rest sequence as one argument.
- Lazy sequences, atoms (`atom`, `swap!`, `reset!`, `compare-and-set!`, watches), and delays.
- JavaScript interop: `js/console.log`, `(.toUpperCase s)`, `(.-PI js/Math)`, `(new js/Error msg)`, `(js/Error. msg)`, `#js []`, `#js {}`, `aget`, `aset`. `set!` assigns a JavaScript property. It does not assign a local; use an atom or `reset!` for that.
- `seq`, `map`, and `reduce` accept JavaScript iterables, `Map`, and plain objects. `clj->js` and `js->clj` convert both ways. `js->clj` takes `{:keywordize-keys true}`. `ex-info`, `ex-data`, `re-find`, `re-matches`, and `re-seq` are in `cljs.core`.
- Vectors are a 32-wide persistent trie. `range`, `map`, and `filter` yield 32 elements per chunk.

Compile errors name the file, line, column, and the form. `compile` writes a source map next to the JavaScript. `clj-lisp run` turns source maps on, so a Node stack points at the `.cljs` file. Run a compiled file yourself with `node --enable-source-maps`.

`(def x 1)` evaluates to `1`. A public `def` / `defn` is exported from the module. `defn-` and `^:private` stay in the file.

Top-level `def` forms use `var`, so functions in one namespace can call each other even when the call appears before the definition (`declare` does the same thing).

## Numbers and limits

Numbers are JavaScript doubles. Ratios such as `1/2` are a read error. `##NaN` is not equal to itself.

These are not implemented: protocols, multimethods, transducers (calling `map` with only a function throws), `core.async`, `deftype`, `defrecord`, and `set!` of a local. `:refer-clojure :exclude` hides referred functions. Core macros such as `when` stay available unqualified so that ordinary code keeps working.

## Self-hosting

The compiler in `src/` is stage 0. It is written in JavaScript and is the bootstrap. The reader, macros, compiler, and command-line program are also written in clj-lisp, under `lisp/clj_lisp/`.

```bash
npm run bootstrap
node self/cli.js eval "(+ 1 2)"
node self/cli.js run examples/fib.cljs
node self/cli.js compile lisp/clj_lisp/cli.cljs -o self2/cli.js -p lisp
node self2/cli.js run examples/fib.cljs
```

`npm run bootstrap` runs stage 0 on `lisp/clj_lisp/cli.cljs` and writes `self/cli.js`. That compiler can compile those sources again, into `self2/`. Both directories are build output.

Compiled programs still import `src/runtime.js`. The persistent collections and the `cljs.core` functions stay in JavaScript.

## Tests

```bash
npm test
```

That runs `node --test`. The self-host test bootstraps `self/cli.js`, checks it against the stage 0 compiler, and compiles the compiler again.
