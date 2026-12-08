(ns clj-lisp.util)

(def js-typeof (js/Function. "x" "return typeof x"))

(defn js-class [x]
  (when (some? x)
    (let [ctor (.-constructor x)]
      (when (some? ctor) (.-name ctor)))))

(defn js-array? [x]
  (.isArray js/Array x))

(defn plain-object? [x]
  (and (some? x)
       (= (js-typeof x) "object")
       (not (js-array? x))
       (let [proto (js/Object.getPrototypeOf x)]
         (or (nil? proto) (identical? proto (.-prototype js/Object))))))

(defn can-meta? [x]
  (or (symbol? x) (keyword? x) (list? x) (vector? x) (map? x) (set? x) (seq? x)))

(defn lazy-seq? [x]
  (= (js-class x) "LazySeq"))

(defn realize [form]
  (loop [form form]
    (if (lazy-seq? form)
      (recur (.sval form))
      form)))

(defn call-form? [form]
  (let [klass (js-class form)]
    (or (= klass "PersistentList") (= klass "Cons") (= klass "IndexedSeq"))))

(defn js-lit? [form]
  (= (js-class form) "JsLit"))

(defn to-array [coll]
  (let [out (js/Array.)]
    (loop [s (seq (realize coll))]
      (when s
        (.push out (first s))
        (recur (next s))))
    out))
