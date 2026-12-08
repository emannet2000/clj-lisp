(ns clj-lisp.macros
  (:require [clj-lisp.util :as util]))

(def ^:private gid (atom 0))

(declare gensym-id sym-named sym-named-kw simple-kw? destructure pb pvec pmap bind-key local-sym lookup-key
         fn-params with-prelude fn-macro defn-macro let-macro loop-macro when-macro when-not-macro
         if-not-macro cond-macro and-macro or-macro threadable-call? insert-thread thread-macro
         some-thread as-macro cond-thread if-let-macro when-let-macro comment-macro doto-macro
         dot-dot-macro time-macro assert-macro delay-macro lazy-seq-macro declare-macro dotimes-macro
         parse-for expand-for for-macro doseq-macro when-first-macro case-macro condp-macro
         builtin-macros)

(defn- gensym-id
  ([] (gensym-id "G__"))
  ([prefix] (symbol (str prefix (swap! gid inc)))))

(defn- simple-kw? [k text]
  (and (keyword? k) (nil? (namespace k)) (= (name k) text)))

(defn- sym-named
  ([text] (symbol text))
  ([ns-name text] (symbol ns-name text)))

(defn destructure [bindings]
  (let [pairs (util/to-array bindings)
        out (js/Array.)]
    (when (odd? (alength pairs))
      (throw (js/Error. "Binding vector requires an even number of forms")))
    (loop [i 0]
      (when (< i (alength pairs))
        (pb out (aget pairs i) (aget pairs (inc i)))
        (recur (+ i 2))))
    out))

(defn- pb [out bind val]
  (cond
    (symbol? bind) (do (.push out bind) (.push out val))
    (vector? bind) (pvec out bind val)
    (map? bind) (pmap out bind val)
    :else (throw (js/Error. (str "Unsupported binding form: " (pr-str bind))))))

(defn- pvec [out bind val]
  (let [gvec (gensym-id "vec__")
        items (util/to-array bind)]
    (.push out gvec)
    (.push out val)
    (loop [i 0 n 0]
      (when (< i (alength items))
        (let [item (aget items i)]
          (cond
            (simple-kw? item "as")
            (do (pb out (aget items (inc i)) gvec)
                (recur (+ i 2) n))
            (and (symbol? item) (nil? (namespace item)) (= (name item) "&"))
            (do (pb out (aget items (inc i)) (list (sym-named "nthrest") gvec n))
                (recur (+ i 2) n))
            :else
            (do (pb out item (list (sym-named "nth") gvec n nil))
                (recur (inc i) (inc n)))))))))

(defn- pmap [out bind val]
  (let [gmap (gensym-id "map__")
        defaults (when (contains? bind :or) (get bind :or))]
    (.push out gmap)
    (.push out val)
    (when (contains? bind :as)
      (pb out (get bind :as) gmap))
    (loop [s (seq bind)]
      (when s
        (let [entry (first s)
              k (first entry)
              v (second entry)]
          (cond
            (and (keyword? k) (nil? (namespace k)) (or (= (name k) "as") (= (name k) "or"))) nil
            (and (keyword? k) (= (name k) "keys"))
            (loop [idents (seq (util/to-array v))]
              (when idents
                (let [ident (first idents)]
                  (bind-key out gmap (local-sym ident) (lookup-key k ident) defaults)
                  (recur (next idents)))))
            (and (keyword? k) (= (name k) "strs"))
            (loop [idents (seq (util/to-array v))]
              (when idents
                (let [ident (first idents)]
                  (bind-key out gmap (local-sym ident) (name ident) defaults)
                  (recur (next idents)))))
            (and (keyword? k) (= (name k) "syms"))
            (loop [idents (seq (util/to-array v))]
              (when idents
                (let [ident (first idents)]
                  (bind-key out gmap (local-sym ident)
                            (list (sym-named "quote") (sym-named (namespace ident) (name ident)))
                            defaults)
                  (recur (next idents)))))
            :else (bind-key out gmap k v defaults)))
        (recur (next s))))))

(defn- bind-key [out gmap local key-form defaults]
  (let [init (if (and (map? defaults) (symbol? local) (contains? defaults local))
               (list (sym-named "get") gmap key-form (get defaults local))
               (list (sym-named "get") gmap key-form))]
    (pb out local init)))

(defn- local-sym [ident]
  (if (or (symbol? ident) (keyword? ident))
    (sym-named (name ident))
    (throw (js/Error. (str "Bad :keys/:strs/:syms entry: " (pr-str ident))))))

(defn- lookup-key [keys-kw ident]
  (if (keyword? ident)
    (sym-named-kw (namespace ident) (name ident))
    (sym-named-kw (or (namespace keys-kw) (namespace ident)) (name ident))))

(defn- sym-named-kw
  ([text] (keyword text))
  ([ns-name text] (if (nil? ns-name) (keyword text) (keyword ns-name text))))

(defn- amp? [item]
  (and (symbol? item) (nil? (namespace item)) (= (name item) "&")))

(defn- fn-params [params-vec]
  (let [items (util/to-array params-vec)
        complex (loop [i 0 found false]
                  (if (or found (>= i (alength items)))
                    found
                    (let [item (aget items i)]
                      (if (amp? item)
                        (recur (+ i 2) (or found (and (aget items (inc i)) (not (symbol? (aget items (inc i)))))))
                        (recur (inc i) (or found (not (symbol? item))))))))]
    (if-not complex
      {:params params-vec :prelude nil}
      (let [params (js/Array.)
            prelude (js/Array.)]
        (loop [i 0]
          (when (< i (alength items))
            (let [item (aget items i)]
              (if (amp? item)
                (let [rest-form (aget items (inc i))]
                  (.push params item)
                  (if (symbol? rest-form)
                    (.push params rest-form)
                    (let [g (gensym-id "rest__")
                          extra (destructure (vector rest-form g))]
                      (.push params g)
                      (loop [s (seq extra)]
                        (when s
                          (.push prelude (first s))
                          (recur (next s))))))
                  (recur (+ i 2)))
                (do
                  (if (symbol? item)
                    (.push params item)
                    (let [g (gensym-id "p__")
                          extra (destructure (vector item g))]
                      (.push params g)
                      (loop [s (seq extra)]
                        (when s
                          (.push prelude (first s))
                          (recur (next s))))))
                  (recur (inc i)))))))
        {:params (apply vector (seq params)) :prelude prelude}))))

(defn- with-prelude [body prelude]
  (if (or (nil? prelude) (zero? (alength prelude)))
    body
    (let [forms (if (pos? (alength body)) body #js [nil])]
      #js [(apply list (concat (list (sym-named "let*") (apply vector (seq prelude))) (seq forms)))])))

(defn- splice [heads tail]
  (apply list (concat heads (seq tail))))

(defn- fn-macro [form]
  (let [items (util/to-array form)
        named (symbol? (aget items 1))
        i (if named 2 1)
        fn-name (when named (aget items 1))]
    (if (vector? (aget items i))
      (let [parsed (fn-params (aget items i))
            body (with-prelude (.slice items (inc i)) (:prelude parsed))
            params (:params parsed)
            head (if fn-name
                   (list (sym-named "fn*") fn-name params)
                   (list (sym-named "fn*") params))]
        (splice head body))
      (let [clauses (js/Array.)]
        (loop [j i]
          (when (< j (alength items))
            (let [clause (util/to-array (aget items j))]
              (when-not (vector? (aget clause 0))
                (throw (js/Error. "fn arity must start with a vector")))
              (let [parsed (fn-params (aget clause 0))
                    body (with-prelude (.slice clause 1) (:prelude parsed))]
                (.push clauses (splice (list (:params parsed)) body))))
            (recur (inc j))))
        (if fn-name
          (splice (list (sym-named "fn*") fn-name) clauses)
          (splice (list (sym-named "fn*")) clauses))))))

(defn- defn-macro [form priv]
  (let [items (util/to-array form)
        raw (aget items 1)]
    (when-not (symbol? raw)
      (throw (js/Error. "defn name must be a symbol")))
    (let [i (atom 2)
          doc (when (string? (aget items @i))
                (let [text (aget items @i)] (swap! i inc) text))
          attrs (when (map? (aget items @i))
                  (let [m (aget items @i)] (swap! i inc) m))
          base (let [m (meta raw)] (when (map? m) m))
          with-doc (if (some? doc) (if base (assoc base :doc doc) (hash-map :doc doc)) base)
          with-attrs (if attrs
                       (loop [s (seq attrs) acc with-doc]
                         (if s
                           (let [entry (first s)]
                             (recur (next s) (if acc
                                               (assoc acc (first entry) (second entry))
                                               (hash-map (first entry) (second entry)))))
                           acc))
                       with-doc)
          with-priv (if priv
                      (if with-attrs (assoc with-attrs :private true) (hash-map :private true))
                      with-attrs)
          plain (if (namespace raw) (symbol (namespace raw) (name raw)) (symbol (name raw)))
          named (if with-priv (with-meta plain with-priv) raw)]
      (list (sym-named "def") named (splice (list (sym-named "fn") plain) (.slice items @i))))))

(defn- let-macro [form]
  (let [items (util/to-array form)]
    (when-not (vector? (aget items 1))
      (throw (js/Error. "let requires a vector for its binding")))
    (splice (list (sym-named "let*") (apply vector (seq (destructure (aget items 1)))))
            (.slice items 2))))

(defn- every-symbol? [items]
  (loop [i 0]
    (if (>= i (alength items))
      true
      (if (symbol? (aget items i)) (recur (inc i)) false))))

(defn- loop-macro [form]
  (let [items (util/to-array form)
        bindings (aget items 1)]
    (when-not (vector? bindings)
      (throw (js/Error. "loop requires a vector for its binding")))
    (let [pairs (util/to-array bindings)]
      (when (odd? (alength pairs))
        (throw (js/Error. "loop requires an even number of forms in binding vector")))
      (let [bs (js/Array.)
            vs (js/Array.)]
        (loop [i 0]
          (when (< i (alength pairs))
            (.push bs (aget pairs i))
            (.push vs (aget pairs (inc i)))
            (recur (+ i 2))))
        (if (every-symbol? bs)
          (splice (list (sym-named "loop*") bindings) (.slice items 2))
          (let [gs (js/Array.)
                outer (js/Array.)
                loop-binds (js/Array.)
                inner (js/Array.)]
            (loop [i 0]
              (when (< i (alength bs))
                (.push gs (if (symbol? (aget bs i)) (aget bs i) (gensym-id "loop__")))
                (recur (inc i))))
            (loop [i 0]
              (when (< i (alength bs))
                (if (symbol? (aget bs i))
                  (do (.push outer (aget gs i)) (.push outer (aget vs i)))
                  (do (.push outer (aget gs i)) (.push outer (aget vs i))
                      (.push outer (aget bs i)) (.push outer (aget gs i))))
                (recur (inc i))))
            (loop [i 0]
              (when (< i (alength gs))
                (.push loop-binds (aget gs i))
                (.push loop-binds (aget gs i))
                (.push inner (aget bs i))
                (.push inner (aget gs i))
                (recur (inc i))))
            (list (sym-named "let")
                  (apply vector (seq outer))
                  (list (sym-named "loop*")
                        (apply vector (seq loop-binds))
                        (splice (list (sym-named "let") (apply vector (seq inner)))
                                (.slice items 2))))))))))

(defn- when-macro [form]
  (let [items (util/to-array form)]
    (list (sym-named "if") (aget items 1) (splice (list (sym-named "do")) (.slice items 2)))))

(defn- when-not-macro [form]
  (let [items (util/to-array form)]
    (list (sym-named "if") (aget items 1) nil (splice (list (sym-named "do")) (.slice items 2)))))

(defn- if-not-macro [form]
  (let [items (util/to-array form)]
    (list (sym-named "if") (aget items 1) (aget items 3) (aget items 2))))

(defn- cond-macro [form]
  (let [items (.slice (util/to-array form) 1)]
    (cond
      (zero? (alength items)) nil
      (= (alength items) 1) (throw (js/Error. "cond requires an even number of forms"))
      :else (list (sym-named "if") (aget items 0) (aget items 1)
                  (cond-macro (splice (list (sym-named "cond")) (.slice items 2)))))))

(defn- and-macro [form]
  (let [items (.slice (util/to-array form) 1)]
    (cond
      (zero? (alength items)) true
      (= (alength items) 1) (aget items 0)
      :else
      (let [g (gensym-id "and__")]
        (list (sym-named "let*") (vector g (aget items 0))
              (list (sym-named "if") g (and-macro (splice (list (sym-named "and")) (.slice items 1))) g))))))

(defn- or-macro [form]
  (let [items (.slice (util/to-array form) 1)]
    (cond
      (zero? (alength items)) nil
      (= (alength items) 1) (aget items 0)
      :else
      (let [g (gensym-id "or__")]
        (list (sym-named "let*") (vector g (aget items 0))
              (list (sym-named "if") g g (or-macro (splice (list (sym-named "or")) (.slice items 1)))))))))

(defn- threadable-call? [step]
  (or (and (list? step) (pos? (count step)))
      (= (util/js-class step) "Cons")))

(defn- insert-thread [step value last]
  (if (threadable-call? step)
    (let [parts (util/to-array step)]
      (if last
        (splice (apply list (seq parts)) #js [value])
        (splice (list (aget parts 0) value) (.slice parts 1))))
    (list step value)))

(defn- thread-macro [form last]
  (let [items (util/to-array form)]
    (loop [i 2 current (aget items 1)]
      (if (>= i (alength items))
        (if (nil? current) nil current)
        (recur (inc i) (insert-thread (aget items i) current last))))))

(defn- some-thread [form last]
  (let [items (util/to-array form)
        steps (.slice items 1)]
    (cond
      (zero? (alength steps)) nil
      (= (alength steps) 1) (aget steps 0)
      :else
      (let [g (gensym-id "thread__")
            threaded (insert-thread (aget steps 1) g last)]
        (list (sym-named "let*")
              (vector g (aget steps 0))
              (list (sym-named "if")
                    (list (sym-named "nil?") g)
                    nil
                    (some-thread (splice (list (aget items 0) threaded) (.slice steps 2)) last)))))))

(defn- as-macro [form]
  (let [items (util/to-array form)
        binding-name (aget items 2)]
    (loop [i 3 current (aget items 1)]
      (if (>= i (alength items))
        current
        (recur (inc i) (list (sym-named "let*") (vector binding-name current) (aget items i)))))))

(defn- cond-thread [form last]
  (let [items (util/to-array form)
        clauses (.slice items 2)]
    (when (odd? (alength clauses))
      (throw (js/Error. "cond-> requires an even number of clause forms")))
    (let [g (gensym-id "cond__")]
      (loop [i (- (alength clauses) 2)
             result g]
        (if (neg? i)
          (list (sym-named "let*") (vector g (aget items 1)) result)
          (let [threaded (insert-thread (aget clauses (inc i)) g last)]
            (recur (- i 2)
                   (list (sym-named "let*")
                         (vector g (list (sym-named "if") (aget clauses i) threaded g))
                         result))))))))

(defn- if-let-macro [form some]
  (let [items (util/to-array form)
        binds (util/to-array (aget items 1))]
    (when (not= (alength binds) 2)
      (throw (js/Error. "if-let requires one binding pair")))
    (let [binding-name (aget binds 0)
          test (if some (list (sym-named "some?") binding-name) binding-name)]
      (list (sym-named "let")
            (vector binding-name (aget binds 1))
            (list (sym-named "if") test (aget items 2) (aget items 3))))))

(defn- when-let-macro [form some]
  (let [items (util/to-array form)
        binds (util/to-array (aget items 1))]
    (when (not= (alength binds) 2)
      (throw (js/Error. "when-let requires one binding pair")))
    (let [binding-name (aget binds 0)
          test (if some (list (sym-named "some?") binding-name) binding-name)]
      (list (sym-named "let")
            (vector binding-name (aget binds 1))
            (splice (list (sym-named "when") test) (.slice items 2))))))

(defn- comment-macro [_form] nil)

(defn- doto-macro [form]
  (let [items (util/to-array form)
        g (gensym-id "doto__")
        steps (js/Array.)]
    (loop [i 2]
      (when (< i (alength items))
        (.push steps (insert-thread (aget items i) g false))
        (recur (inc i))))
    (splice (list (sym-named "let*") (vector g (aget items 1)))
            (.concat steps #js [g]))))

(defn- dot-dot-macro [form]
  (let [items (util/to-array form)]
    (loop [i 2 current (aget items 1)]
      (if (>= i (alength items))
        current
        (let [step (aget items i)]
          (cond
            (list? step)
            (let [parts (util/to-array step)]
              (recur (inc i) (splice (list (sym-named ".") current (aget parts 0)) (.slice parts 1))))
            (symbol? step)
            (recur (inc i) (list (sym-named ".") current (sym-named (str "-" (name step)))))
            :else (throw (js/Error. ".. expects a member name or call"))))))))

(defn- time-macro [form]
  (let [expr (aget (util/to-array form) 1)
        t (gensym-id "t__")
        v (gensym-id "v__")]
    (list (sym-named "let*")
          (vector t (list (symbol "js" "Date.now")))
          (list (sym-named "let*")
                (vector v expr)
                (list (sym-named "println") "Elapsed:"
                      (list (sym-named "-") (list (symbol "js" "Date.now")) t)
                      "ms")
                v))))

(defn- assert-macro [form]
  (let [items (util/to-array form)
        message (if (< (alength items) 3)
                  (list (sym-named "str") "Assert failed: "
                        (list (sym-named "pr-str") (list (sym-named "quote") (aget items 1))))
                  (aget items 2))]
    (list (sym-named "if") (aget items 1) nil
          (list (sym-named "throw") (list (sym-named "new") (symbol "js" "Error") message)))))

(defn- delay-macro [form]
  (let [body (.slice (util/to-array form) 1)
        forms (if (pos? (alength body)) body #js [nil])]
    (list (sym-named "delay*") (splice (list (sym-named "fn*") (vector)) forms))))

(defn- lazy-seq-macro [form]
  (let [body (.slice (util/to-array form) 1)
        forms (if (pos? (alength body)) body #js [nil])]
    (list (sym-named "lazy-seq*") (splice (list (sym-named "fn*") (vector)) forms))))

(defn- declare-macro [form]
  (let [names (.slice (util/to-array form) 1)
        defs (js/Array.)]
    (loop [i 0]
      (when (< i (alength names))
        (.push defs (list (sym-named "def") (aget names i)))
        (recur (inc i))))
    (splice (list (sym-named "do")) defs)))

(defn- dotimes-macro [form]
  (let [items (util/to-array form)
        binding (util/to-array (aget items 1))
        limit (gensym-id "n__")]
    (list (sym-named "let*")
          (vector limit (aget binding 1))
          (list (sym-named "loop*")
                (vector (aget binding 0) 0)
                (list (sym-named "if")
                      (list (sym-named "<") (aget binding 0) limit)
                      (splice (list (sym-named "do"))
                              (.concat (.slice items 2)
                                       #js [(list (sym-named "recur")
                                                  (list (sym-named "inc") (aget binding 0)))]))
                      nil)))))

(defn- parse-for [items]
  (let [raw (js/Array.)]
    (loop [i 0]
      (when (< i (alength items))
        (let [left (aget items i)]
          (if (and (keyword? left) (nil? (namespace left))
                   (or (= (name left) "let") (= (name left) "when") (= (name left) "while")))
            (.push raw #js {:mod (name left) :expr (aget items (inc i))})
            (.push raw #js {:bind left :expr (aget items (inc i))})))
        (recur (+ i 2))))
    (let [binds (js/Array.)]
      (loop [i 0]
        (when (< i (alength raw))
          (let [clause (aget raw i)]
            (if-not (.-mod clause)
              (.push binds #js {:bind (.-bind clause) :expr (.-expr clause) :lets nil :when nil :while nil})
              (let [prev (aget binds (dec (alength binds)))]
                (when-not prev (throw (js/Error. "for modifier without a binding")))
                (cond
                  (= (.-mod clause) "let") (set! (.-lets prev) (.-expr clause))
                  (= (.-mod clause) "when")
                  (set! (.-when prev)
                        (if (.-when prev)
                          (list (sym-named "and") (.-when prev) (.-expr clause))
                          (.-expr clause)))
                  :else (set! (.-while prev) (.-expr clause))))))
          (recur (inc i))))
      binds)))

(defn- expand-for [clauses body]
  (if (zero? (alength clauses))
    (list (sym-named "list") (splice (list (sym-named "do")) (if (pos? (alength body)) body #js [nil])))
    (let [clause (aget clauses 0)
          inner0 (expand-for (.slice clauses 1) body)
          inner1 (if (.-lets clause) (list (sym-named "let") (.-lets clause) inner0) inner0)
          inner (if (.-when clause)
                  (list (sym-named "if") (.-when clause) inner1 (list (sym-named "list")))
                  inner1)
          coll (if (.-while clause)
                 (list (sym-named "take-while")
                       (list (sym-named "fn") (vector (.-bind clause)) (.-while clause))
                       (.-expr clause))
                 (.-expr clause))]
      (list (sym-named "mapcat") (list (sym-named "fn") (vector (.-bind clause)) inner) coll))))

(defn- for-macro [form]
  (let [items (util/to-array form)]
    (expand-for (parse-for (util/to-array (aget items 1))) (.slice items 2))))

(defn- doseq-macro [form]
  (let [items (util/to-array form)]
    (list (sym-named "dorun") (splice (list (sym-named "for") (aget items 1)) (.slice items 2)))))

(defn- when-first-macro [form]
  (let [items (util/to-array form)
        binds (util/to-array (aget items 1))
        g (gensym-id "xs__")]
    (list (sym-named "let*")
          (vector g (aget binds 1))
          (list (sym-named "when")
                (list (sym-named "seq") g)
                (splice (list (sym-named "let") (vector (aget binds 0) (list (sym-named "first") g)))
                        (.slice items 2))))))

(defn- case-macro [form]
  (let [items (util/to-array form)
        clauses (.slice items 2)
        fallback (when (odd? (alength clauses)) (.pop clauses))
        g (gensym-id "case__")]
    (loop [i (- (alength clauses) 2)
           chain fallback]
      (if (neg? i)
        (list (sym-named "let*") (vector g (aget items 1)) chain)
        (let [test (aget clauses i)
              tests (if (list? test) (util/to-array test) #js [test])
              cond-form (loop [j 0 acc nil]
                          (if (>= j (alength tests))
                            acc
                            (let [check (list (sym-named "=") g (list (sym-named "quote") (aget tests j)))]
                              (recur (inc j) (if (nil? acc) check (list (sym-named "or") acc check))))))]
          (recur (- i 2) (list (sym-named "if") cond-form (aget clauses (inc i)) chain)))))))

(defn- condp-macro [form]
  (let [items (util/to-array form)
        pred (aget items 1)
        expr (aget items 2)
        clauses (.slice items 3)
        parsed (js/Array.)]
    (loop [i 0]
      (when (< i (alength clauses))
        (if (= i (dec (alength clauses)))
          (.push parsed #js {:fallback (aget clauses i)})
          (if (and (keyword? (aget clauses (inc i)))
                   (nil? (namespace (aget clauses (inc i))))
                   (= (name (aget clauses (inc i))) ">>"))
            (do (.push parsed #js {:test (aget clauses i) :fn (aget clauses (+ i 2)) :arrow true})
                (recur (+ i 3)))
            (do (.push parsed #js {:test (aget clauses i) :result (aget clauses (inc i))})
                (recur (+ i 2)))))))
    (let [e (gensym-id "expr__")]
      (loop [i (dec (alength parsed))
             chain nil]
        (if (neg? i)
          (list (sym-named "let*") (vector e expr) chain)
          (let [clause (aget parsed i)]
            (if (and (some? (.-fallback clause)) (= i (dec (alength parsed))))
              (recur (dec i) (.-fallback clause))
              (let [g (gensym-id "pred__")
                    result (if (.-arrow clause) (list (.-fn clause) g) (.-result clause))]
                (recur (dec i)
                       (list (sym-named "let*")
                             (vector g (list pred (.-test clause) e))
                             (list (sym-named "if") g result chain)))))))))))

(defn builtin-macros []
  (let [table (js/Map.)]
    (.set table "defn" (fn [form] (defn-macro form false)))
    (.set table "defn-" (fn [form] (defn-macro form true)))
    (.set table "fn" fn-macro)
    (.set table "let" let-macro)
    (.set table "loop" loop-macro)
    (.set table "when" when-macro)
    (.set table "when-not" when-not-macro)
    (.set table "when-let" (fn [form] (when-let-macro form false)))
    (.set table "when-some" (fn [form] (when-let-macro form true)))
    (.set table "when-first" when-first-macro)
    (.set table "if-not" if-not-macro)
    (.set table "if-let" (fn [form] (if-let-macro form false)))
    (.set table "if-some" (fn [form] (if-let-macro form true)))
    (.set table "cond" cond-macro)
    (.set table "condp" condp-macro)
    (.set table "case" case-macro)
    (.set table "and" and-macro)
    (.set table "or" or-macro)
    (.set table "->" (fn [form] (thread-macro form false)))
    (.set table "->>" (fn [form] (thread-macro form true)))
    (.set table "some->" (fn [form] (some-thread form false)))
    (.set table "some->>" (fn [form] (some-thread form true)))
    (.set table "as->" as-macro)
    (.set table "cond->" (fn [form] (cond-thread form false)))
    (.set table "cond->>" (fn [form] (cond-thread form true)))
    (.set table "comment" comment-macro)
    (.set table "doto" doto-macro)
    (.set table ".." dot-dot-macro)
    (.set table "time" time-macro)
    (.set table "assert" assert-macro)
    (.set table "delay" delay-macro)
    (.set table "for" for-macro)
    (.set table "doseq" doseq-macro)
    (.set table "dotimes" dotimes-macro)
    (.set table "declare" declare-macro)
    (.set table "lazy-seq" lazy-seq-macro)
    table))
