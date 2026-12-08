(ns clj-lisp.host)

(defn require-mod [id]
  (let [mod (js/process.getBuiltinModule "node:module")
        req (.createRequire mod (.-url js/import.meta))]
    (req id)))

(defn path-mod [] (require-mod "node:path"))
(defn fs-mod [] (require-mod "node:fs"))
(defn os-mod [] (require-mod "node:os"))
(defn url-mod [] (require-mod "node:url"))

(defn this-file []
  ((.-fileURLToPath (url-mod)) (.-url js/import.meta)))

(defn runtime-file []
  (let [path (path-mod)
        fs (fs-mod)]
    (loop [dir (.dirname path (this-file))]
      (let [candidate (.join path dir "src" "runtime.js")]
        (cond
          (.existsSync fs candidate) (.resolve path candidate)
          (= dir (.dirname path dir)) (throw (js/Error. "Cannot find src/runtime.js"))
          :else (recur (.dirname path dir)))))))

(defn file-url [file]
  (.-href ((.-pathToFileURL (url-mod)) file)))

(defn read-stdin []
  (.readFileSync (fs-mod) 0 "utf8"))
