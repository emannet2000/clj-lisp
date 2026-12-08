(ns clj-lisp.cli
  (:require [clj-lisp.compiler :as compiler]
            [clj-lisp.host :as host]
            [clj-lisp.reader :as reader]))

(defn- join-with [sep parts]
  (.join parts sep))

(defn- usage []
  "clj-lisp — compile a ClojureScript-style Lisp to JavaScript\n\nUsage\n  clj-lisp compile <file.cljs> -o <file.js> [-p <src-dir>]\n  clj-lisp run <file.cljs> [-p <src-dir>]\n  clj-lisp repl\n  clj-lisp eval <code>\n  clj-lisp eval                 read code from stdin\n\n-p, --src     directory searched for namespaces (app.util → app/util.cljs)\n-o, --output  file to write\n")

(defn- parse-args [argv]
  (let [parsed #js {:help false :output nil :src (js/Array.) :rest (js/Array.)}]
    (loop [i 0]
      (when (< i (alength argv))
        (let [arg (aget argv i)]
          (cond
            (or (= arg "-h") (= arg "--help"))
            (do (set! (.-help parsed) true) (recur (inc i)))
            (or (= arg "-o") (= arg "--output"))
            (do (set! (.-output parsed) (aget argv (inc i))) (recur (+ i 2)))
            (or (= arg "-p") (= arg "--src"))
            (do (.push (.-src parsed) (aget argv (inc i))) (recur (+ i 2)))
            :else
            (do (.push (.-rest parsed) arg) (recur (inc i)))))))
    parsed))

(defn- fail [error]
  (cond
    (and error (.-located error)) (.error js/console (.-message error))
    (and error (.-stack error)) (.error js/console (.-stack error))
    :else (.error js/console (if (and error (.-message error)) (.-message error) error)))
  (set! (.-exitCode js/process) 1))

(defn- source-paths [parsed file]
  (let [paths (js/Array.)]
    (loop [i 0]
      (when (< i (alength (.-src parsed)))
        (.push paths (aget (.-src parsed) i))
        (recur (inc i))))
    (.push paths (js/process.cwd))
    (when file
      (.unshift paths (.dirname (host/path-mod) (.resolve (host/path-mod) file))))
    paths))

(defn- run-file [file parsed]
  (when (fn? (.-setSourceMapsEnabled js/process))
    (.setSourceMapsEnabled js/process true))
  (let [fs (host/fs-mod)
        path (host/path-mod)
        os (host/os-mod)
        dir (.mkdtempSync fs (.join path (.tmpdir os) "clj-lisp-"))
        output (.join path dir "program.js")]
    (compiler/compile-file file output #js {:outDir dir :sourcePaths (source-paths parsed file)})
    (.then (js/import (host/file-url output))
           (fn [_] nil)
           (fn [error] (fail error)))))

(defn- prompt-for [rl buffer env]
  (.setPrompt rl (if (pos? (count @buffer)) "... " (str (.-ns env) "=> ")))
  (.prompt rl))

(defn- repl []
  (let [env (compiler/create-env #js {:mode "eval"})
        readline (host/require-mod "node:readline")
        rl (.createInterface readline #js {:input (.-stdin js/process)
                                            :output (.-stdout js/process)
                                            :prompt "user=> "})
        buffer (atom "")]
    (.on rl "line"
         (fn [line]
           (reset! buffer (str @buffer (if (pos? (count @buffer)) "\n" "") line))
           (if (= (.trim @buffer) "")
             (do (reset! buffer "") (prompt-for rl buffer env))
             (if-not (reader/form-complete @buffer env)
               (prompt-for rl buffer env)
               (do
                 (try
                   (let [value (compiler/execute @buffer #js {:env env})]
                     (.log js/console (pr-str value)))
                   (catch js/Error error
                     (.error js/console (.-message error))))
                 (reset! buffer "")
                 (prompt-for rl buffer env))))))
    (.on rl "close" (fn [] (js/process.exit 0)))
    (prompt-for rl buffer env)))

(defn -main []
  (let [argv (.slice (.-argv js/process) 2)
        command (aget argv 0)
        parsed (parse-args (.slice argv 1))]
    (cond
      (or (nil? command) (.-help parsed) (= command "help"))
      (.write (.-stdout js/process) (usage))
      (= command "compile")
      (let [file (aget (.-rest parsed) 0)]
        (if (or (not file) (not (.-output parsed)))
          (fail (js/Error. "compile requires a source file and -o output.js"))
          (try
            (compiler/compile-file file (.-output parsed) #js {:sourcePaths (source-paths parsed file)})
            (catch js/Error error
              (fail error)))))
      (= command "run")
      (let [file (aget (.-rest parsed) 0)]
        (if-not file
          (fail (js/Error. "run requires a source file"))
          (try
            (run-file file parsed)
            (catch js/Error error
              (fail error)))))
      (= command "eval")
      (try
        (let [source (if (pos? (alength (.-rest parsed)))
                       (join-with " " (.-rest parsed))
                       (host/read-stdin))]
          (.log js/console (pr-str (compiler/execute source #js {:sourcePaths (source-paths parsed nil)}))))
        (catch js/Error error
          (fail error)))
      (= command "repl") (repl)
      :else (fail (js/Error. (str "Unknown command: " command "\n\n" (usage)))))))

(-main)
