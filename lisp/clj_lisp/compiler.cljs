(ns clj-lisp.compiler
  (:require [clj-lisp.host :as host]
            [clj-lisp.macros :as macros]
            [clj-lisp.reader :as reader]
            [clj-lisp.registry :as reg]
            [clj-lisp.util :as util]))

(def ^:private node-path (host/path-mod))
(def ^:private node-fs (host/fs-mod))
(def ^:private runtime-file (host/runtime-file))

(def ^:private reserved
  #{"break" "case" "catch" "class" "const" "continue" "debugger" "default" "delete"
    "do" "else" "export" "extends" "finally" "for" "function" "if" "import" "in"
    "instanceof" "new" "return" "super" "switch" "this" "throw" "try" "typeof"
    "var" "void" "while" "with" "yield" "enum" "await" "implements" "interface"
    "let" "package" "private" "protected" "public" "static" "arguments" "eval"
    "null" "true" "false"})

(def ^:private munge-table
  {"-" "_" ":" "_COLON_" "+" "_PLUS_" ">" "_GT_" "<" "_LT_" "=" "_EQ_"
   "~" "_TILDE_" "!" "_BANG_" "@" "_CIRCA_" "#" "_SHARP_" "'" "_SQUOTE_"
   "\"" "_DQUOTE_" "%" "_PERCENT_" "^" "_CARET_" "&" "_AMPERSAND_" "*" "_STAR_"
   "|" "_BAR_" "{" "_LBRACE_" "}" "_RBRACE_" "[" "_LBRACK_" "]" "_RBRACK_"
   "/" "_SLASH_" "\\" "_BSLASH_" "?" "_QMARK_" "." "_DOT_"})

(def ^:private js-ident-re #"^[A-Za-z_$][A-Za-z0-9_$]*$")
(def ^:private js-path-re #"^[A-Za-z_$][A-Za-z0-9_$]*(\.[A-Za-z_$][A-Za-z0-9_$]*)*$")
(def ^:private munge-char-re #"^[A-Za-z0-9_$]$")
(def ^:private munge-digit-re #"^[0-9]")
(def ^:private vlq-chars "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/")
(def ^:private marker-open (js/String.fromCharCode 0xe000))
(def ^:private marker-close (js/String.fromCharCode 0xe001))

(declare opt munge-name map-keys default-refers create-env snapshot-env restore-env rt loc-of copy-loc
         located-error with-loc mark-source fresh forms-of special-name special-call? lookup-local
         js-path? js-ident? wrap-expr prop-access member-expr find-macro expand-form value-def
         import-expr resolve-qualified resolve-symbol emit-number emit-keyword emit-symbol emit-regex
         emit-quoted emit-quoted-raw compile-js-lit compile-many compile-expr compile-expr-expanded
         compile-call compile-special compile-if-expr compile-do-expr compile-body-expr with-locals
         bind-pairs compile-bindings compile-loop compile-tail compile-tail-body compile-if-tail
         compile-do-tail compile-let-tail compile-recur parse-params parse-fn arity-label compile-fn
         compile-fixed-header compile-arity-function compile-arity-branch compile-multi-arity
         private-sym? emit-var compile-def compile-defmacro sym-ns-name unquote-spec array-has?
         unique-resolved infer-roots ns-candidates find-ns-file ns-out-file compile-dependency
         finish-require refer-names refer-defs refer-macro-names load-require apply-refer-clojure
         compile-ns compile-dot-method compile-dot compile-new assign-target compile-set compile-try
         catch-type compile-top-form compile-program rel-import emit-exports encode-vlq decode-markers
         encode-mappings emit-module write-module join-with execute transpile compile-file)

(defn- join-with [sep parts]
  (.join parts sep))

(defn- opt [options kw js-key]
  (cond
    (nil? options) nil
    (map? options) (get options kw)
    :else (aget options js-key)))

(defn- munge-name [text]
  (let [chars (js/Array.from (or text ""))
        out (js/Array.)]
    (loop [i 0]
      (when (< i (alength chars))
        (let [ch (aget chars i)
              mapped (get munge-table ch)]
          (cond
            (some? mapped) (.push out mapped)
            (.test munge-char-re ch) (.push out ch)
            :else (.push out (str "_" (.toString (.codePointAt ch 0) 16) "_"))))
        (recur (inc i))))
    (let [joined (.join out "")]
      (if (or (= joined "") (contains? reserved joined) (.test munge-digit-re joined))
        (str joined "$")
        joined))))

(defn- map-keys [table]
  (let [out (js/Array.)]
    (loop [s (seq table)]
      (when s
        (.push out (nth (first s) 0))
        (recur (next s))))
    out))

(defn- default-refers []
  (let [refers (js/Map.)
        names (map-keys reg/core-fns)]
    (loop [i 0]
      (when (< i (alength names))
        (let [sym-name (aget names i)]
          (.set refers sym-name #js {:ns "cljs.core" :name sym-name}))
        (recur (inc i))))
    refers))

(defn create-env [& args]
  (let [options (or (first args) #js {})
        paths (opt options :source-paths "sourcePaths")
        given-vars (opt options :vars "vars")]
    #js {:ns "user"
         :moduleNs "user"
         :aliases (js/Map.)
         :refers (default-refers)
         :defs (js/Map.)
         :macros (js/Map.)
         :builtinMacros (macros/builtin-macros)
         :locals (js/Array.)
         :loopStack (js/Array.)
         :uid 0
         :unit 1
         :nextUnit 1
         :mode (or (opt options :mode "mode") "eval")
         :rtOverride nil
         :statements (js/Array.)
         :imports (js/Array.)
         :definedHere (js/Array.)
         :vars (or given-vars #js {})
         :compiledNs (js/Set.)
         :compiling (js/Set.)
         :sourcePaths (if paths (util/to-array paths) #js [(js/process.cwd)])
         :outDir (opt options :out-dir "outDir")
         :file (opt options :file "file")
         :nsFiles (js/Map.)
         :locs (js/Array.)
         :source nil
         :loc nil
         :locForm nil}))

(defn- snapshot-env [env]
  #js {:ns (.-ns env)
       :moduleNs (.-moduleNs env)
       :aliases (js/Map. (.-aliases env))
       :refers (js/Map. (.-refers env))
       :defs (js/Map. (.-defs env))
       :macros (js/Map. (.-macros env))
       :statements (.slice (.-statements env))
       :imports (.slice (.-imports env))
       :definedHere (.slice (.-definedHere env))
       :compiledNs (js/Set. (.-compiledNs env))
       :nsFiles (js/Map. (.-nsFiles env))
       :uid (.-uid env)
       :unit (.-unit env)
       :nextUnit (.-nextUnit env)
       :file (.-file env)
       :outDir (.-outDir env)
       :mode (.-mode env)
       :sourcePaths (.slice (.-sourcePaths env))
       :locs (.slice (.-locs env))
       :source (.-source env)
       :loc (.-loc env)
       :locForm (.-locForm env)})

(defn- restore-env [env snap]
  (set! (.-ns env) (.-ns snap))
  (set! (.-moduleNs env) (.-moduleNs snap))
  (set! (.-aliases env) (.-aliases snap))
  (set! (.-refers env) (.-refers snap))
  (set! (.-defs env) (.-defs snap))
  (set! (.-macros env) (.-macros snap))
  (set! (.-statements env) (.-statements snap))
  (set! (.-imports env) (.-imports snap))
  (set! (.-definedHere env) (.-definedHere snap))
  (set! (.-compiledNs env) (.-compiledNs snap))
  (set! (.-nsFiles env) (.-nsFiles snap))
  (set! (.-uid env) (.-uid snap))
  (set! (.-unit env) (.-unit snap))
  (set! (.-nextUnit env) (.-nextUnit snap))
  (set! (.-file env) (.-file snap))
  (set! (.-outDir env) (.-outDir snap))
  (set! (.-mode env) (.-mode snap))
  (set! (.-sourcePaths env) (.-sourcePaths snap))
  (set! (.-locs env) (.-locs snap))
  (set! (.-source env) (.-source snap))
  (set! (.-loc env) (.-loc snap))
  (set! (.-locForm env) (.-locForm snap)))

(defn- rt [env]
  (or (.-rtOverride env) (if (= (.-mode env) "module") "$$RT" "rt")))

(defn- loc-of [form]
  (let [m (meta form)]
    (when (map? m)
      (let [line (get m :line)
            column (get m :column)]
        (when (number? line)
          #js {:line line :column (if (number? column) column 1)})))))

(defn- copy-loc [from to]
  (let [loc (loc-of from)]
    (if (or (nil? loc) (nil? to) (not (util/can-meta? to)) (loc-of to))
      to
      (let [m (meta to)
            base (if (map? m) m {})]
        (with-meta to (assoc base :line (.-line loc) :column (.-column loc)))))))

(defn- located-error [env form error]
  (if (and error (.-located error))
    (throw error)
    (let [own (when (some? form) (loc-of form))
          loc (or own (.-loc env))]
      (if (or (nil? error) (nil? loc))
        (throw error)
        (let [file (or (.-file env) "<repl>")
              shown (if own form (or (.-locForm env) form))
              wrapped (js/Error. (str file ":" (.-line loc) ":" (.-column loc) ": " (.-message error) "\n  " (pr-str shown)))]
          (set! (.-located wrapped) true)
          (set! (.-cause wrapped) error)
          (throw wrapped))))))

(defn- with-loc [env form f]
  (let [own (loc-of form)
        prev-loc (.-loc env)
        prev-form (.-locForm env)]
    (when own
      (set! (.-loc env) own)
      (set! (.-locForm env) form))
    (try
      (f own)
      (catch js/Error error
        (located-error env form error))
      (finally
        (set! (.-loc env) prev-loc)
        (set! (.-locForm env) prev-form)))))

(defn- mark-source [env loc code]
  (if (or (nil? loc) (not= (.-mode env) "module") (not (.-file env)) (.-rtOverride env))
    code
    (let [id (alength (.-locs env))]
      (.push (.-locs env) loc)
      (str marker-open id marker-close code))))

(defn- fresh [env prefix]
  (set! (.-uid env) (inc (.-uid env)))
  (str (munge-name (if (or (nil? prefix) (= prefix "")) "G" prefix)) "_" (.-uid env)))

(defn- forms-of [form]
  (util/to-array (util/realize form)))

(defn- special-name [sym]
  (when (and (symbol? sym) (nil? (namespace sym)) (contains? reg/specials (name sym)))
    (name sym)))

(defn- special-call? [form sym-name]
  (let [value (util/realize form)]
    (and (util/call-form? value)
         (= (special-name (aget (forms-of value) 0)) sym-name))))

(defn- lookup-local [env sym-name]
  (loop [i (dec (alength (.-locals env)))]
    (when (>= i 0)
      (let [found (.get (aget (.-locals env) i) sym-name)]
        (if found found (recur (dec i)))))))

(defn- js-path? [text]
  (.test js-path-re text))

(defn- js-ident? [text]
  (.test js-ident-re text))

(defn- wrap-expr [expr]
  (if (js-path? expr) expr (str "(" expr ")")))

(defn- prop-access [member]
  (if (js-ident? member)
    (str "." member)
    (str "[" (js/JSON.stringify member) "]")))

(defn- member-expr [obj-expr member call-args]
  (let [obj (wrap-expr obj-expr)
        access (prop-access member)]
    (if (nil? call-args)
      (str obj access)
      (str obj access "(" (join-with ", " call-args) ")"))))

(defn- find-macro [env sym]
  (cond
    (not (symbol? sym)) nil
    (and (nil? (namespace sym)) (or (special-name sym) (.startsWith (name sym) "."))) nil
    (and (nil? (namespace sym)) (lookup-local env (name sym))) nil
    (namespace sym)
    (let [ns-name (or (.get (.-aliases env) (namespace sym)) (namespace sym))]
      (if (or (= ns-name "cljs.core") (= ns-name "clojure.core"))
        (.get (.-builtinMacros env) (name sym))
        (.get (.-macros env) (str ns-name "/" (name sym)))))
    :else
    (let [local-key (str (.-ns env) "/" (name sym))]
      (cond
        (.has (.-macros env) local-key) (.get (.-macros env) local-key)
        (and (.has (.-defs env) local-key) (not (.-macro (.get (.-defs env) local-key)))) nil
        :else
        (let [ref (.get (.-refers env) (name sym))]
          (if ref
            (let [referred (.get (.-macros env) (str (.-ns ref) "/" (.-name ref)))]
              (cond
                referred referred
                (or (= (.-ns ref) "cljs.core") (= (.-ns ref) "clojure.core"))
                (.get (.-builtinMacros env) (.-name ref))
                :else nil))
            (.get (.-builtinMacros env) (name sym))))))))

(defn- expand-form [env form]
  (let [origin (util/realize form)]
    (loop [i 0 current origin]
      (cond
        (not (util/call-form? current)) (copy-loc origin current)
        (>= i 128) (throw (js/Error. (str "Macro expansion exceeded 128 iterations: " (pr-str form))))
        :else
        (let [head (aget (forms-of current) 0)
              macro (find-macro env head)]
          (if-not macro
            (copy-loc origin current)
            (let [next-form (util/realize (macro current))]
              (if (identical? next-form current)
                current
                (recur (inc i) next-form)))))))))

(defn- value-def [env var-info]
  (when (.-macro var-info)
    (throw (js/Error. (str "Can't take the value of macro " (.-ns var-info) "/" (.-name var-info)))))
  (if (or (.-rtOverride env) (not= (.-mode env) "module"))
    (if (and (not (.-rtOverride env)) (.-js var-info) (= (.-unit var-info) (.-unit env)))
      (.-js var-info)
      (str "vars[" (js/JSON.stringify (str (.-ns var-info) "/" (.-name var-info))) "]"))
    (if (and (.-js var-info) (= (.-unit var-info) (.-unit env)))
      (.-js var-info)
      (import-expr env (.-ns var-info) (.-exportName var-info)))))

(defn- import-expr [env ns-name export-name]
  (let [found (loop [i 0]
                (when (< i (alength (.-imports env)))
                  (let [item (aget (.-imports env) i)]
                    (if (= (.-ns item) ns-name)
                      item
                      (recur (inc i))))))
        dep (if found
              found
              (let [file (.get (.-nsFiles env) ns-name)]
                (when-not file
                  (throw (js/Error. (str "Namespace is not loaded: " ns-name))))
                (let [created #js {:ns ns-name
                                   :file file
                                   :local (fresh env (.replaceAll ns-name "." "_"))}]
                  (.push (.-imports env) created)
                  created)))]
    (str (.-local dep) "." export-name)))

(defn- resolve-qualified [env ns-name sym-name]
  (cond
    (or (= ns-name "cljs.core") (= ns-name "clojure.core"))
    (cond
      (contains? reg/core-fns sym-name) (str (rt env) "." (get reg/core-fns sym-name))
      (.has (.-builtinMacros env) sym-name) (throw (js/Error. (str "Can't take the value of macro " sym-name)))
      :else (throw (js/Error. (str "Unable to resolve symbol: " ns-name "/" sym-name))))
    (= (reg/builtin-runtime-ns ns-name) "clojure_string")
    (let [mapped (get reg/string-fns sym-name)]
      (if mapped
        (str (rt env) ".clojure_string." mapped)
        (throw (js/Error. (str "No such var: " ns-name "/" sym-name)))))
    (= (reg/builtin-runtime-ns ns-name) "clojure_set")
    (let [mapped (get reg/set-fns sym-name)]
      (if mapped
        (str (rt env) ".clojure_set." mapped)
        (throw (js/Error. (str "No such var: " ns-name "/" sym-name)))))
    :else
    (let [var-info (.get (.-defs env) (str ns-name "/" sym-name))]
      (if var-info
        (value-def env var-info)
        (throw (js/Error. (str "Unable to resolve symbol: " ns-name "/" sym-name)))))))

(defn- resolve-symbol [env sym]
  (when-not (symbol? sym)
    (throw (js/Error. (str "Not a symbol: " (pr-str sym)))))
  (cond
    (= (namespace sym) "js")
    (let [raw (name sym)
          ctor (.endsWith raw ".")
          js-name (if ctor (.slice raw 0 (dec (alength raw))) raw)]
      (when-not (js-path? js-name)
        (throw (js/Error. (str "Invalid JavaScript name: js/" raw))))
      #js {:expr js-name :ctor ctor})
    (special-name sym)
    (throw (js/Error. (str "Can't take the value of special form " (name sym))))
    (nil? (namespace sym))
    (let [local (lookup-local env (name sym))]
      (if local
        #js {:expr (.-js local) :ctor false}
        (let [own (.get (.-defs env) (str (.-ns env) "/" (name sym)))]
          (if own
            #js {:expr (value-def env own) :ctor false}
            (let [ref (.get (.-refers env) (name sym))]
              (cond
                ref #js {:expr (resolve-qualified env (.-ns ref) (.-name ref)) :ctor false}
                (.has (.-builtinMacros env) (name sym))
                (throw (js/Error. (str "Can't take the value of macro " (name sym))))
                :else (throw (js/Error. (str "Unable to resolve symbol: " (name sym))))))))))
    :else
    (let [ns-name (or (.get (.-aliases env) (namespace sym)) (namespace sym))]
      #js {:expr (resolve-qualified env ns-name (name sym)) :ctor false})))

(defn- emit-number [n]
  (cond
    (js/Number.isNaN n) "NaN"
    (= n js/Infinity) "Infinity"
    (= n js/Number.NEGATIVE_INFINITY) "-Infinity"
    (js/Object.is n -0) "-0"
    :else (str n)))

(defn- emit-keyword [env kw]
  (if (namespace kw)
    (str (rt env) ".keyword(" (js/JSON.stringify (namespace kw)) ", " (js/JSON.stringify (name kw)) ")")
    (str (rt env) ".keyword(" (js/JSON.stringify (name kw)) ")")))

(defn- emit-symbol [env sym]
  (if (namespace sym)
    (str (rt env) ".symbol(" (js/JSON.stringify (namespace sym)) ", " (js/JSON.stringify (name sym)) ")")
    (str (rt env) ".symbol(" (js/JSON.stringify (name sym)) ")")))

(defn- emit-regex [re]
  (str "new RegExp(" (js/JSON.stringify (.-source re)) ", " (js/JSON.stringify (.-flags re)) ")"))

(defn- emit-quoted [env form]
  (let [base (emit-quoted-raw env form)]
    (if-not (util/can-meta? form)
      base
      (let [m (meta form)]
        (if-not (and (map? m) (pos? (count m)))
          base
          (let [kept (dissoc m :line :column)]
            (if (zero? (count kept))
              base
              (str (rt env) ".withMeta(" base ", " (emit-quoted env kept) ")"))))))))

(defn- emit-quoted-raw [env form]
  (let [form (util/realize form)]
    (cond
      (nil? form) "null"
      (or (true? form) (false? form)) (str form)
      (number? form) (emit-number form)
      (string? form) (js/JSON.stringify form)
      (keyword? form) (emit-keyword env form)
      (symbol? form) (emit-symbol env form)
      (char? form) (str (rt env) ".char(" (js/JSON.stringify (.-value form)) ")")
      (regexp? form) (emit-regex form)
      (util/js-lit? form) (compile-js-lit env form true)
      (and (list? form) (empty? form)) (str (rt env) ".list()")
      (vector? form) (str (rt env) ".vector(" (join-with ", " (let [items (util/to-array form)
                                                                    out (js/Array.)]
                                                                (loop [i 0]
                                                                  (when (< i (alength items))
                                                                    (.push out (emit-quoted env (aget items i)))
                                                                    (recur (inc i))))
                                                                out)) ")")
      (map? form) (str (rt env) ".hashMap(" (join-with ", " (let [out (js/Array.)]
                                                              (loop [s (seq form)]
                                                                (when s
                                                                  (let [entry (first s)]
                                                                    (.push out (emit-quoted env (nth entry 0)))
                                                                    (.push out (emit-quoted env (nth entry 1))))
                                                                  (recur (next s))))
                                                              out)) ")")
      (set? form) (str (rt env) ".hashSet(" (join-with ", " (let [items (forms-of form)
                                                                  out (js/Array.)]
                                                              (loop [i 0]
                                                                (when (< i (alength items))
                                                                  (.push out (emit-quoted env (aget items i)))
                                                                  (recur (inc i))))
                                                              out)) ")")
      (util/call-form? form) (str (rt env) ".list(" (join-with ", " (let [items (forms-of form)
                                                                          out (js/Array.)]
                                                                      (loop [i 0]
                                                                        (when (< i (alength items))
                                                                          (.push out (emit-quoted env (aget items i)))
                                                                          (recur (inc i))))
                                                                      out)) ")")
      :else (throw (js/Error. (str "Cannot quote value: " (pr-str form)))))))

(defn- compile-js-lit [env lit quoted]
  (let [form (.-form lit)]
    (cond
      (vector? form)
      (let [items (util/to-array form)
            out (js/Array.)]
        (loop [i 0]
          (when (< i (alength items))
            (.push out (if quoted (emit-quoted env (aget items i)) (compile-expr env (aget items i))))
            (recur (inc i))))
        (str "[" (join-with ", " out) "]"))
      (map? form)
      (let [props (js/Array.)]
        (loop [s (seq form)]
          (when s
            (let [entry (first s)
                  k (nth entry 0)
                  v (nth entry 1)
                  val (if quoted (emit-quoted env v) (compile-expr env v))]
              (if (or (string? k) (keyword? k))
                (let [text (if (keyword? k) (name k) k)]
                  (if (js-ident? text)
                    (.push props (str text ": " val))
                    (.push props (str "[" (js/JSON.stringify text) "]: " val))))
                (let [key-expr (if quoted (emit-quoted env k) (compile-expr env k))]
                  (.push props (str "[" key-expr "]: " val)))))
            (recur (next s))))
        (str "({" (join-with ", " props) "})"))
      :else (throw (js/Error. "#js expects a vector or a map")))))

(defn- compile-many [env forms]
  (let [out (js/Array.)]
    (loop [i 0]
      (when (< i (alength forms))
        (.push out (compile-expr env (aget forms i)))
        (recur (inc i))))
    out))

(defn- compile-expr [env form]
  (let [raw (util/realize form)]
    (with-loc env raw
      (fn [own]
        (let [expanded (expand-form env raw)]
          (mark-source env (or own (loc-of expanded)) (compile-expr-expanded env expanded)))))))

(defn- compile-expr-expanded [env form]
  (cond
    (nil? form) "null"
    (or (true? form) (false? form)) (str form)
    (number? form) (emit-number form)
    (string? form) (js/JSON.stringify form)
    (keyword? form) (emit-keyword env form)
    (symbol? form) (.-expr (resolve-symbol env form))
    (char? form) (str (rt env) ".char(" (js/JSON.stringify (.-value form)) ")")
    (regexp? form) (emit-regex form)
    (util/js-lit? form) (compile-js-lit env form false)
    (vector? form) (str (rt env) ".vector(" (join-with ", " (compile-many env (util/to-array form))) ")")
    (map? form) (str (rt env) ".hashMap(" (join-with ", " (let [out (js/Array.)]
                                                            (loop [s (seq form)]
                                                              (when s
                                                                (let [entry (first s)]
                                                                  (.push out (compile-expr env (nth entry 0)))
                                                                  (.push out (compile-expr env (nth entry 1))))
                                                                (recur (next s))))
                                                            out)) ")")
    (set? form) (str (rt env) ".hashSet(" (join-with ", " (compile-many env (forms-of form))) ")")
    (util/js-array? form) (str "[" (join-with ", " (compile-many env form)) "]")
    (util/plain-object? form)
    (let [props (js/Array.)]
      (loop [s (seq form)]
        (when s
          (let [entry (first s)
                obj-key (nth entry 0)
                compiled (compile-expr env (nth entry 1))]
            (if (js-ident? obj-key)
              (.push props (str obj-key ": " compiled))
              (.push props (str "[" (js/JSON.stringify obj-key) "]: " compiled))))
          (recur (next s))))
      (str "({" (join-with ", " props) "})"))
    (and (list? form) (empty? form)) (throw (js/Error. "Can't call nil"))
    (util/call-form? form) (compile-call env form)
    :else (throw (js/Error. (str "Cannot compile value: " (pr-str form))))))

(defn- compile-call [env form]
  (let [items (forms-of form)]
    (when (= (alength items) 0)
      (throw (js/Error. "Can't call nil")))
    (let [head (aget items 0)]
      (when (and (symbol? head)
                 (or (= (namespace head) "cljs.core") (= (namespace head) "clojure.core"))
                 (or (= (name head) "unquote") (= (name head) "unquote-splicing")))
        (throw (js/Error. (str (name head) " is not allowed outside syntax-quote"))))
      (let [special (special-name head)]
        (cond
          special (compile-special env special items)
          (and (symbol? head) (nil? (namespace head)) (.startsWith (name head) "."))
          (compile-dot-method env (.slice (name head) 1) (.slice items 1))
          :else
          (let [arg-exprs (compile-many env (.slice items 1))]
            (if (symbol? head)
              (let [resolved (resolve-symbol env head)]
                (if (.-ctor resolved)
                  (str "new " (wrap-expr (.-expr resolved)) "(" (join-with ", " arg-exprs) ")")
                  (str (wrap-expr (.-expr resolved)) "(" (join-with ", " arg-exprs) ")")))
              (str (rt env) ".invoke(" (compile-expr env head) ", " (join-with ", " arg-exprs) ")"))))))))

(defn- compile-special [env spec-name items]
  (cond
    (= spec-name "quote") (emit-quoted env (aget items 1))
    (= spec-name "if") (compile-if-expr env items)
    (= spec-name "do") (compile-do-expr env (.slice items 1))
    (= spec-name "let*") (compile-bindings env items)
    (= spec-name "loop*") (compile-loop env items)
    (= spec-name "fn*") (compile-fn env items)
    (or (= spec-name "def") (= spec-name "defmacro") (= spec-name "ns"))
    (throw (js/Error. (str spec-name " is only allowed at the top level")))
    (= spec-name "recur") (throw (js/Error. "recur is not in tail position"))
    (= spec-name "throw")
    (do
      (when (< (alength items) 2) (throw (js/Error. "throw requires an expression")))
      (str "(() => { throw " (compile-expr env (aget items 1)) "; })()"))
    (= spec-name "try") (compile-try env items)
    (= spec-name "new") (compile-new env items)
    (= spec-name "set!") (compile-set env items)
    (= spec-name ".") (compile-dot env items)
    (= spec-name "var")
    (do
      (when-not (symbol? (aget items 1)) (throw (js/Error. "var requires a symbol")))
      (.-expr (resolve-symbol env (aget items 1))))
    (or (= spec-name "catch") (= spec-name "finally"))
    (throw (js/Error. (str spec-name " outside try")))
    :else (throw (js/Error. (str "Special form is not implemented: " spec-name)))))

(defn- compile-if-expr [env items]
  (let [test (compile-expr env (aget items 1))
        then-expr (compile-expr env (aget items 2))
        else-expr (compile-expr env (aget items 3))]
    (str "(" (rt env) ".truthy(" test ") ? (" then-expr ") : (" else-expr "))")))

(defn- compile-do-expr [env body]
  (let [n (alength body)]
    (cond
      (= n 0) "null"
      (= n 1) (compile-expr env (aget body 0))
      :else
      (let [lines (js/Array.)]
        (loop [i 0]
          (if (< i (dec n))
            (do
              (.push lines (str (compile-expr env (aget body i)) ";"))
              (recur (inc i)))
            (do
              (.push lines (str "return " (compile-expr env (aget body i)) ";"))
              (str "(() => {\n" (join-with "\n" lines) "\n})()"))))))))

(defn- compile-body-expr [env body]
  (compile-do-expr env body))

(defn- with-locals [env f]
  (.push (.-locals env) (js/Map.))
  (try
    (f)
    (finally
      (.pop (.-locals env)))))

(defn- bind-pairs [env pairs decl]
  (when (not= (mod (alength pairs) 2) 0)
    (throw (js/Error. "Binding vector requires an even number of forms")))
  (let [lines (js/Array.)
        names (js/Array.)]
    (loop [i 0]
      (when (< i (alength pairs))
        (let [sym (aget pairs i)]
          (when-not (and (symbol? sym) (nil? (namespace sym)))
            (throw (js/Error. (str "Binding must be a simple symbol, got " (pr-str sym)))))
          (let [init (compile-expr env (aget pairs (inc i)))
                js-name (fresh env (name sym))]
            (.set (.at (.-locals env) -1) (name sym) #js {:js js-name})
            (.push lines (str decl " " js-name " = " init ";"))
            (.push names js-name)))
        (recur (+ i 2))))
    #js {:lines lines :names names}))

(defn- compile-bindings [env items]
  (let [pairs (forms-of (aget items 1))
        body (.slice items 2)]
    (with-locals env
      (fn []
        (let [bound (bind-pairs env pairs "const")
              value (compile-body-expr env body)]
          (str "(() => {\n" (join-with "\n" (.-lines bound)) "\nreturn " value ";\n})()"))))))

(defn- compile-loop [env items]
  (let [pairs (forms-of (aget items 1))
        body (.slice items 2)]
    (with-locals env
      (fn []
        (let [bound (bind-pairs env pairs "let")]
          (.push (.-loopStack env) #js {:params (.-names bound)})
          (try
            (let [tail (compile-tail-body env body)]
              (str "(() => {\n" (join-with "\n" (.-lines bound)) "\nwhile (true) {\n" tail "\n}\n})()"))
            (finally
              (.pop (.-loopStack env)))))))))

(defn- compile-tail [env form]
  (let [raw (util/realize form)]
    (with-loc env raw
      (fn [own]
        (let [expanded (expand-form env raw)
              code (cond
                     (special-call? expanded "recur") (compile-recur env (forms-of expanded))
                     (special-call? expanded "if") (compile-if-tail env (forms-of expanded))
                     (special-call? expanded "do") (compile-do-tail env (.slice (forms-of expanded) 1))
                     (special-call? expanded "let*") (compile-let-tail env (forms-of expanded))
                     (special-call? expanded "throw")
                     (str "throw " (compile-expr env (aget (forms-of expanded) 1)) ";")
                     :else (str "return " (compile-expr env expanded) ";"))]
          (mark-source env (or own (loc-of expanded)) code))))))

(defn- compile-tail-body [env body]
  (let [n (alength body)]
    (if (= n 0)
      "return null;"
      (let [lines (js/Array.)]
        (loop [i 0]
          (if (< i (dec n))
            (do
              (.push lines (str (compile-expr env (aget body i)) ";"))
              (recur (inc i)))
            (do
              (.push lines (compile-tail env (aget body i)))
              (join-with "\n" lines))))))))

(defn- compile-if-tail [env items]
  (let [test (compile-expr env (aget items 1))
        then-tail (compile-tail env (aget items 2))
        else-tail (compile-tail env (aget items 3))]
    (str "if (" (rt env) ".truthy(" test ")) {\n" then-tail "\n} else {\n" else-tail "\n}")))

(defn- compile-do-tail [env body]
  (compile-tail-body env body))

(defn- compile-let-tail [env items]
  (let [pairs (forms-of (aget items 1))
        body (.slice items 2)]
    (with-locals env
      (fn []
        (let [bound (bind-pairs env pairs "const")
              tail (compile-tail-body env body)]
          (str "{\n" (join-with "\n" (.-lines bound)) "\n" tail "\n}"))))))

(defn- compile-recur [env items]
  (let [frame (.at (.-loopStack env) -1)]
    (when-not frame (throw (js/Error. "recur is not in tail position")))
    (let [args (.slice items 1)]
      (when (not= (alength args) (alength (.-params frame)))
        (throw (js/Error. (str "Wrong number of args (" (alength args) ") passed to recur, expected " (alength (.-params frame))))))
      (let [temps (js/Array.)
            lines (js/Array.)]
        (loop [i 0]
          (when (< i (alength args))
            (set! (.-uid env) (inc (.-uid env)))
            (let [temp (str "recur_" (.-uid env))
                  expr (compile-expr env (aget args i))]
              (.push temps #js {:temp temp :expr expr})
              (.push lines (str "const " temp " = " expr ";")))
            (recur (inc i))))
        (loop [i 0]
          (when (< i (alength (.-params frame)))
            (.push lines (str (aget (.-params frame) i) " = " (.-temp (aget temps i)) ";"))
            (recur (inc i))))
        (.push lines "continue;")
        (join-with "\n" lines)))))

(defn- parse-params [vec-form]
  (let [items (forms-of vec-form)
        fixed (js/Array.)
        rest-sym (atom nil)]
    (loop [i 0]
      (when (< i (alength items))
        (let [param (aget items i)]
          (when-not (and (symbol? param) (nil? (namespace param)))
            (throw (js/Error. "Parameter must be a simple symbol")))
          (if (= (name param) "&")
            (let [rest-param (aget items (inc i))]
              (when-not (and (symbol? rest-param) (nil? (namespace rest-param)))
                (throw (js/Error. "Rest parameter must be a simple symbol")))
              (when (< (+ i 2) (alength items))
                (throw (js/Error. "Rest parameter must be last")))
              (reset! rest-sym rest-param))
            (do
              (.push fixed param)
              (recur (inc i)))))))
    #js {:fixed fixed :rest @rest-sym}))

(defn- parse-fn [items]
  (let [named (symbol? (aget items 1))
        start (if named 2 1)
        fn-name (when named (aget items 1))
        arities (js/Array.)]
    (if (vector? (aget items start))
      (.push arities #js {:params (aget items start) :body (.slice items (inc start))})
      (loop [i start]
        (when (< i (alength items))
          (let [clause (forms-of (aget items i))]
            (when-not (vector? (aget clause 0))
              (throw (js/Error. "fn* arity must start with a vector")))
            (.push arities #js {:params (aget clause 0) :body (.slice clause 1)}))
          (recur (inc i)))))
    (when (= (alength arities) 0)
      (throw (js/Error. "fn* requires an arity")))
    #js {:name fn-name :arities arities}))

(defn- arity-label [fn-name]
  (js/JSON.stringify (if fn-name (name fn-name) "fn")))

(defn- compile-fixed-header [env parsed label exact]
  (let [names (js/Array.)
        lines (js/Array.)
        fixed (.-fixed parsed)]
    (if exact
      (.push lines (str "if (arguments.length !== " (alength fixed) ") throw new Error(\"Wrong number of args (\" + arguments.length + \") passed to \" + " label ");"))
      (.push lines (str "if (arguments.length < " (alength fixed) ") throw new Error(\"Wrong number of args (\" + arguments.length + \") passed to \" + " label ");")))
    (loop [index 0]
      (when (< index (alength fixed))
        (let [param (aget fixed index)
              js-name (fresh env (name param))]
          (.set (.at (.-locals env) -1) (name param) #js {:js js-name})
          (.push names js-name)
          (.push lines (str "let " js-name " = arguments[" index "];")))
        (recur (inc index))))
    (when (.-rest parsed)
      (let [js-name (fresh env (name (.-rest parsed)))]
        (.set (.at (.-locals env) -1) (name (.-rest parsed)) #js {:js js-name})
        (.push names js-name)
        (.push lines (str "let " js-name " = " (rt env) ".seq(Array.prototype.slice.call(arguments, " (alength fixed) "));"))))
    #js {:names names :lines lines}))

(defn- compile-arity-function [env fname arity fn-name]
  (let [parsed (parse-params (.-params arity))
        label (arity-label fn-name)]
    (with-locals env
      (fn []
        (if-not (.-rest parsed)
          (let [params (js/Array.)
                fixed (.-fixed parsed)]
            (loop [i 0]
              (when (< i (alength fixed))
                (let [param (aget fixed i)
                      js-name (fresh env (name param))]
                  (.set (.at (.-locals env) -1) (name param) #js {:js js-name})
                  (.push params js-name))
                (recur (inc i))))
            (.push (.-loopStack env) #js {:params params})
            (try
              (let [body (compile-tail-body env (.-body arity))]
                (str "(function " fname "(" (join-with ", " params) ") {\nif (arguments.length !== " (alength fixed) ") throw new Error(\"Wrong number of args (\" + arguments.length + \") passed to \" + " label ");\nwhile (true) {\n" body "\n}\n})"))
              (finally
                (.pop (.-loopStack env)))))
          (let [header (compile-fixed-header env parsed label false)]
            (.push (.-loopStack env) #js {:params (.-names header)})
            (try
              (let [body (compile-tail-body env (.-body arity))]
                (str "(function " fname "() {\n" (join-with "\n" (.-lines header)) "\nwhile (true) {\n" body "\n}\n})"))
              (finally
                (.pop (.-loopStack env))))))))))

(defn- compile-arity-branch [env arity fn-name variadic]
  (let [parsed (parse-params (.-params arity))
        test (if variadic
               (str "arguments.length >= " (alength (.-fixed parsed)))
               (str "arguments.length === " (alength (.-fixed parsed))))]
    (with-locals env
      (fn []
        (let [header (compile-fixed-header env parsed (arity-label fn-name) (not variadic))]
          (.push (.-loopStack env) #js {:params (.-names header)})
          (try
            (let [body (compile-tail-body env (.-body arity))]
              (str "if (" test ") {\n" (join-with "\n" (.-lines header)) "\nwhile (true) {\n" body "\n}\n}"))
            (finally
              (.pop (.-loopStack env)))))))))

(defn- compile-multi-arity [env fname arities fn-name]
  (let [exact (js/Array.)
        variadic (js/Array.)]
    (loop [i 0]
      (when (< i (alength arities))
        (let [arity (aget arities i)
              parsed (parse-params (.-params arity))]
          (if (.-rest parsed)
            (.push variadic arity)
            (.push exact arity)))
        (recur (inc i))))
    (when (> (alength variadic) 1)
      (throw (js/Error. "Only one variadic arity is allowed")))
    (let [seen (js/Set.)]
      (loop [i 0]
        (when (< i (alength exact))
          (let [n (alength (.-fixed (parse-params (.-params (aget exact i)))))]
            (when (.has seen n)
              (throw (js/Error. (str "Duplicate arity: " n))))
            (.add seen n))
          (recur (inc i)))))
    (let [branches (js/Array.)]
      (loop [i 0]
        (when (< i (alength exact))
          (.push branches (compile-arity-branch env (aget exact i) fn-name false))
          (recur (inc i))))
      (when (pos? (alength variadic))
        (.push branches (compile-arity-branch env (aget variadic 0) fn-name true)))
      (str "(function " fname "() {\n" (join-with "\n" branches) "\nthrow new Error(\"Wrong number of args (\" + arguments.length + \") passed to \" + " (arity-label fn-name) ");\n})"))))

(defn- compile-fn [env items]
  (let [parsed (parse-fn items)
        fname (fresh env (if (.-name parsed) (name (.-name parsed)) "fn"))]
    (with-locals env
      (fn []
        (when (.-name parsed)
          (.set (.at (.-locals env) -1) (name (.-name parsed)) #js {:js fname}))
        (let [arities (.-arities parsed)]
          (if (= (alength arities) 1)
            (compile-arity-function env fname (aget arities 0) (.-name parsed))
            (compile-multi-arity env fname arities (.-name parsed))))))))

(defn- private-sym? [sym]
  (let [value (meta sym)]
    (and (map? value) (= (get value :private) true))))

(defn- emit-var [env var-name init priv]
  (let [key (str (.-ns env) "/" var-name)
        existing (.get (.-defs env) key)
        js-name (if (and existing (.-js existing) (= (.-unit existing) (.-unit env)) (not (.-macro existing)))
                  (do
                    (.push (.-statements env) (str (.-js existing) " = " init ";"))
                    (.-js existing))
                  (let [created (fresh env var-name)]
                    (.push (.-statements env) (str "var " created " = " init ";"))
                    created))]
    (when (not= (.-mode env) "module")
      (.push (.-statements env) (str "vars[" (js/JSON.stringify key) "] = " js-name ";")))
    (.set (.-defs env) key #js {:js js-name
                                :macro false
                                :private (if priv true false)
                                :ns (.-ns env)
                                :name var-name
                                :unit (.-unit env)
                                :exportName (munge-name var-name)})
    (.push (.-definedHere env) key)
    js-name))

(defn- compile-def [env items]
  (let [name-sym (aget items 1)]
    (when-not (and (symbol? name-sym) (nil? (namespace name-sym)))
      (throw (js/Error. "def name must be a simple symbol")))
    (let [n (alength items)]
      (cond
        (<= n 2) (emit-var env (name name-sym) "null" (private-sym? name-sym))
        (= n 3) (emit-var env (name name-sym) (compile-expr env (aget items 2)) (private-sym? name-sym))
        (and (= n 4) (string? (aget items 2)))
        (emit-var env (name name-sym) (compile-expr env (aget items 3)) (private-sym? name-sym))
        :else (throw (js/Error. "Too many arguments to def"))))))

(defn- compile-defmacro [env items]
  (let [raw (aget items 1)]
    (when-not (and (symbol? raw) (nil? (namespace raw)))
      (throw (js/Error. "defmacro name must be a simple symbol")))
    (let [i (if (string? (aget items 2))
              (if (map? (aget items 3)) 4 3)
              (if (map? (aget items 2)) 3 2))
          tail (.slice items i)
          args (js/Array.)]
      (.push args (symbol "fn"))
      (.push args (symbol (name raw)))
      (loop [j 0]
        (when (< j (alength tail))
          (.push args (aget tail j))
          (recur (inc j))))
      (let [fn-form (apply list (seq args))
            previous (.-rtOverride env)]
        (set! (.-rtOverride env) "rt")
        (let [macro-fn (try
                         (let [js-code (compile-expr env fn-form)]
                           (try
                             ((js/Function. "rt" "vars" (str "return (" js-code ");")) (runtime-namespace) (.-vars env))
                             (catch js/Error error
                               (throw (js/Error. (str "Failed to compile macro " (name raw) ": " (.-message error) "\n" js-code))))))
                         (finally
                           (set! (.-rtOverride env) previous)))
              key (str (.-ns env) "/" (name raw))]
          (.set (.-macros env) key (fn [form] (.apply macro-fn nil (.slice (forms-of form) 1))))
          (.set (.-defs env) key #js {:js nil
                                      :macro true
                                      :private true
                                      :ns (.-ns env)
                                      :name (name raw)
                                      :unit (.-unit env)
                                      :exportName (munge-name (name raw))})
          "null")))))

(defn- sym-ns-name [sym]
  (if-not (symbol? sym)
    (throw (js/Error. (str "Namespace name must be a symbol, got " (pr-str sym))))
    (if (namespace sym)
      (str (namespace sym) "." (name sym))
      (name sym))))

(defn- unquote-spec [spec]
  (if-not (util/call-form? spec)
    spec
    (let [items (forms-of spec)
          head (aget items 0)]
      (if (and (symbol? head) (nil? (namespace head)) (= (name head) "quote"))
        (aget items 1)
        spec))))

(defn- array-has? [arr item]
  (loop [i 0]
    (cond
      (>= i (alength arr)) false
      (= (aget arr i) item) true
      :else (recur (inc i)))))

(defn- unique-resolved [paths]
  (let [seen (js/Set.)
        out (js/Array.)]
    (loop [i 0]
      (when (< i (alength paths))
        (let [item (.resolve node-path (aget paths i))]
          (when-not (.has seen item)
            (.add seen item)
            (.push out item)))
        (recur (inc i))))
    out))

(defn- ns-candidates [ns-name]
  (let [parts (.split ns-name ".")
        dotted (.join parts "/")
        underscored-parts (js/Array.)]
    (loop [i 0]
      (when (< i (alength parts))
        (.push underscored-parts (.replaceAll (aget parts i) "-" "_"))
        (recur (inc i))))
    (let [underscored (.join underscored-parts "/")
          names (js/Array.)]
      (if (= underscored dotted)
        (.push names dotted)
        (do (.push names dotted) (.push names underscored)))
      (let [out (js/Array.)]
        (loop [i 0]
          (when (< i (alength names))
            (.push out (str (aget names i) ".cljs"))
            (.push out (str (aget names i) ".cljc"))
            (recur (inc i))))
        out))))

(defn- infer-roots [file ns-name]
  (if (or (not file) (not ns-name))
    (js/Array.)
    (let [abs (.resolve node-path file)
          relatives (ns-candidates ns-name)
          roots (js/Array.)]
      (loop [i 0]
        (when (< i (alength relatives))
          (let [rel (.join (.split (aget relatives i) "/") (.-sep node-path))]
            (when (.endsWith abs rel)
              (.push roots (.slice abs 0 (- (alength abs) (alength rel))))))
          (recur (inc i))))
      roots)))

(defn- find-ns-file [env ns-name]
  (let [roots (.-sourcePaths env)
        rels (ns-candidates ns-name)]
    (loop [ri 0]
      (if (>= ri (alength roots))
        nil
        (let [found (loop [ci 0]
                      (when (< ci (alength rels))
                        (let [full (.join node-path (aget roots ri) (aget rels ci))]
                          (if (and (.existsSync node-fs full) (.isFile (.statSync node-fs full)))
                            full
                            (recur (inc ci))))))]
          (if found found (recur (inc ri))))))))

(defn- ns-out-file [out-dir ns-name]
  (let [parts (.split ns-name ".")
        mapped (js/Array.)]
    (loop [i 0]
      (when (< i (alength parts))
        (.push mapped (.replaceAll (aget parts i) "-" "_"))
        (recur (inc i))))
    (.join node-path out-dir (str (join-with (.-sep node-path) mapped) ".js"))))

(defn- compile-dependency [env ns-name]
  (when-not (or (reg/builtin-runtime-ns ns-name) (.has (.-compiledNs env) ns-name))
    (when (.has (.-compiling env) ns-name)
      (throw (js/Error. (str "Circular namespace dependency: " ns-name))))
    (let [file (find-ns-file env ns-name)]
      (when-not file
        (throw (js/Error. (str "Cannot find namespace " ns-name))))
      (let [saved #js {:ns (.-ns env)
                       :moduleNs (.-moduleNs env)
                       :aliases (.-aliases env)
                       :refers (.-refers env)
                       :statements (.-statements env)
                       :imports (.-imports env)
                       :definedHere (.-definedHere env)
                       :unit (.-unit env)
                       :file (.-file env)
                       :sourcePaths (.-sourcePaths env)
                       :mode (.-mode env)
                       :locs (.-locs env)
                       :source (.-source env)
                       :loc (.-loc env)
                       :locForm (.-locForm env)}]
        (.add (.-compiling env) ns-name)
        (set! (.-locs env) (js/Array.))
        (try
          (set! (.-aliases env) (js/Map.))
          (set! (.-refers env) (default-refers))
          (set! (.-ns env) ns-name)
          (set! (.-moduleNs env) ns-name)
          (set! (.-nextUnit env) (inc (.-nextUnit env)))
          (set! (.-unit env) (.-nextUnit env))
          (set! (.-file env) file)
          (set! (.-definedHere env) (js/Array.))
          (set! (.-imports env) (js/Array.))
          (let [child (js/Array.)
                roots (infer-roots file ns-name)]
            (loop [i 0]
              (when (< i (alength roots))
                (.push child (aget roots i))
                (recur (inc i))))
            (.push child (.dirname node-path file))
            (loop [i 0]
              (when (< i (alength (.-sourcePaths saved)))
                (.push child (aget (.-sourcePaths saved) i))
                (recur (inc i))))
            (set! (.-sourcePaths env) (unique-resolved child)))
          (let [source (.readFileSync node-fs file "utf8")]
            (if (= (.-mode env) "module")
              (do
                (when-not (.-outDir env)
                  (throw (js/Error. (str "outDir is required to compile namespace " ns-name))))
                (set! (.-statements env) (js/Array.))
                (let [last (compile-program env source)]
                  (when (not= last "null")
                    (.push (.-statements env) (str last ";"))))
                (let [out-file (ns-out-file (.-outDir env) ns-name)]
                  (.mkdirSync node-fs (.dirname node-path out-file) #js {:recursive true})
                  (write-module env out-file)
                  (.set (.-nsFiles env) ns-name out-file)))
              (let [bucket (js/Array.)]
                (set! (.-statements env) bucket)
                (let [last (compile-program env source)]
                  (when (not= last "null")
                    (.push bucket (str last ";"))))
                (loop [i 0]
                  (when (< i (alength bucket))
                    (.push (.-statements saved) (aget bucket i))
                    (recur (inc i)))))))
          (.add (.-compiledNs env) ns-name)
          (finally
            (.delete (.-compiling env) ns-name)
            (set! (.-ns env) (.-ns saved))
            (set! (.-moduleNs env) (.-moduleNs saved))
            (set! (.-aliases env) (.-aliases saved))
            (set! (.-refers env) (.-refers saved))
            (set! (.-statements env) (.-statements saved))
            (set! (.-imports env) (.-imports saved))
            (set! (.-definedHere env) (.-definedHere saved))
            (set! (.-unit env) (.-unit saved))
            (set! (.-file env) (.-file saved))
            (set! (.-sourcePaths env) (.-sourcePaths saved))
            (set! (.-mode env) (.-mode saved))
            (set! (.-locs env) (.-locs saved))
            (set! (.-source env) (.-source saved))
            (set! (.-loc env) (.-loc saved))
            (set! (.-locForm env) (.-locForm saved))))))))

(defn- refer-names [env names ns-name]
  (loop [i 0]
    (when (< i (alength names))
      (let [sym-name (aget names i)]
        (.set (.-refers env) sym-name #js {:ns ns-name :name sym-name}))
      (recur (inc i)))))

(defn- refer-defs [env lib]
  (let [vals (js/Array.from (.values (.-defs env)))]
    (loop [i 0]
      (when (< i (alength vals))
        (let [var-info (aget vals i)]
          (when (and (= (.-ns var-info) lib) (not (.-private var-info)) (not (.-macro var-info)))
            (.set (.-refers env) (.-name var-info) #js {:ns lib :name (.-name var-info)})))
        (recur (inc i))))))

(defn- refer-macro-names [env lib]
  (let [prefix (str lib "/")
        keys (js/Array.from (.keys (.-macros env)))]
    (loop [i 0]
      (when (< i (alength keys))
        (let [map-key (aget keys i)]
          (when (.startsWith map-key prefix)
            (let [sym-name (.slice map-key (alength prefix))]
              (.set (.-refers env) sym-name #js {:ns lib :name sym-name}))))
        (recur (inc i))))))

(defn- finish-require [env lib alias-name refer refer-all]
  (compile-dependency env lib)
  (when alias-name
    (.set (.-aliases env) alias-name lib))
  (when refer-all
    (cond
      (or (= lib "cljs.core") (= lib "clojure.core"))
      (refer-names env (map-keys reg/core-fns) "cljs.core")
      (= (reg/builtin-runtime-ns lib) "clojure_string")
      (refer-names env (map-keys reg/string-fns) lib)
      (= (reg/builtin-runtime-ns lib) "clojure_set")
      (refer-names env (map-keys reg/set-fns) lib)
      :else
      (do
        (refer-defs env lib)
        (refer-macro-names env lib))))
  (loop [i 0]
    (when (< i (alength refer))
      (let [sym-name (aget refer i)]
        (.set (.-refers env) sym-name #js {:ns lib :name sym-name}))
      (recur (inc i)))))

(defn- load-require [env raw-spec refer-all-default]
  (let [spec (unquote-spec raw-spec)]
    (cond
      (symbol? spec) (finish-require env (sym-ns-name spec) nil (js/Array.) refer-all-default)
      (vector? spec)
      (let [parts (forms-of spec)
            lib (sym-ns-name (aget parts 0))
            alias-name (atom nil)
            refer (js/Array.)
            refer-all (atom (if refer-all-default true false))]
        (loop [i 1]
          (when (< i (alength parts))
            (let [opt-key (aget parts i)]
              (when-not (keyword? opt-key)
                (throw (js/Error. (str "Bad require option: " (pr-str opt-key)))))
              (cond
                (= (name opt-key) "as")
                (let [alias-sym (aget parts (inc i))]
                  (when-not (symbol? alias-sym)
                    (throw (js/Error. ":as expects a symbol")))
                  (reset! alias-name (name alias-sym))
                  (recur (+ i 2)))
                (or (= (name opt-key) "refer") (= (name opt-key) "refer-macros"))
                (let [names (aget parts (inc i))]
                  (if (and (keyword? names) (= (name names) "all"))
                    (reset! refer-all true)
                    (let [name-forms (forms-of names)]
                      (loop [j 0]
                        (when (< j (alength name-forms))
                          (let [item (aget name-forms j)]
                            (when-not (symbol? item)
                              (throw (js/Error. ":refer expects symbols")))
                            (.push refer (name item)))
                          (recur (inc j))))))
                  (recur (+ i 2)))
                (= (name opt-key) "include-macros")
                (recur (+ i 2))
                :else (throw (js/Error. (str "Unsupported require option: " (name opt-key))))))))
        (finish-require env lib @alias-name refer @refer-all))
      :else (throw (js/Error. (str "Bad require spec: " (pr-str spec)))))))

(defn- apply-refer-clojure [env args]
  (let [only (atom nil)
        exclude (js/Set.)]
    (loop [i 0]
      (when (< i (alength args))
        (let [opt-key (aget args i)]
          (when-not (keyword? opt-key)
            (throw (js/Error. "Bad refer-clojure clause")))
          (cond
            (= (name opt-key) "exclude")
            (let [syms (forms-of (aget args (inc i)))]
              (loop [j 0]
                (when (< j (alength syms))
                  (.add exclude (name (aget syms j)))
                  (recur (inc j))))
              (recur (+ i 2)))
            (= (name opt-key) "only")
            (let [syms (forms-of (aget args (inc i)))
                  names (js/Array.)]
              (loop [j 0]
                (when (< j (alength syms))
                  (.push names (name (aget syms j)))
                  (recur (inc j))))
              (reset! only names)
              (recur (+ i 2)))
            (= (name opt-key) "rename") (recur (+ i 2))
            :else (throw (js/Error. (str "Unsupported refer-clojure option: " (name opt-key))))))))
    (when @only
      (let [entries (js/Array.from (.entries (.-refers env)))]
        (loop [i 0]
          (when (< i (alength entries))
            (let [pair (aget entries i)
                  sym-name (aget pair 0)
                  ref (aget pair 1)]
              (when (or (= (.-ns ref) "cljs.core") (= (.-ns ref) "clojure.core"))
                (.delete (.-refers env) sym-name)))
            (recur (inc i)))))
      (let [names @only]
        (loop [i 0]
          (when (< i (alength names))
            (let [sym-name (aget names i)]
              (.set (.-refers env) sym-name #js {:ns "cljs.core" :name sym-name}))
            (recur (inc i))))))
    (let [excluded (js/Array.from exclude)]
      (loop [i 0]
        (when (< i (alength excluded))
          (let [sym-name (aget excluded i)
                ref (.get (.-refers env) sym-name)]
            (when (and ref (or (= (.-ns ref) "cljs.core") (= (.-ns ref) "clojure.core")))
              (.delete (.-refers env) sym-name)))
          (recur (inc i)))))))

(defn- compile-ns [env items]
  (set! (.-ns env) (sym-ns-name (aget items 1)))
  (set! (.-moduleNs env) (.-ns env))
  (set! (.-aliases env) (js/Map.))
  (set! (.-refers env) (default-refers))
  (let [roots (infer-roots (.-file env) (.-ns env))]
    (loop [i 0]
      (when (< i (alength roots))
        (let [resolved (.resolve node-path (aget roots i))]
          (when-not (array-has? (.-sourcePaths env) resolved)
            (.unshift (.-sourcePaths env) resolved)))
        (recur (inc i)))))
  (let [after-doc (if (string? (aget items 2)) 3 2)
        start (if (map? (aget items after-doc)) (inc after-doc) after-doc)]
    (loop [i start]
      (when (< i (alength items))
        (let [clause (unquote-spec (aget items i))
              parts (forms-of clause)
              head (aget parts 0)]
          (when-not (keyword? head)
            (throw (js/Error. "ns clause must start with a keyword")))
          (cond
            (or (= (name head) "require") (= (name head) "require-macros"))
            (loop [j 1]
              (when (< j (alength parts))
                (load-require env (aget parts j) false)
                (recur (inc j))))
            (= (name head) "use")
            (loop [j 1]
              (when (< j (alength parts))
                (load-require env (aget parts j) true)
                (recur (inc j))))
            (= (name head) "refer-clojure") (apply-refer-clojure env (.slice parts 1))
            (= (name head) "import") nil
            :else (throw (js/Error. (str "Unsupported ns clause: " (name head))))))
        (recur (inc i))))))

(defn- compile-dot-method [env member args]
  (when (= member "")
    (throw (js/Error. "Missing method name")))
  (when (= (alength args) 0)
    (throw (js/Error. (str "Missing object in call of ." member))))
  (let [obj (compile-expr env (aget args 0))]
    (if (.startsWith member "-")
      (do
        (when (not= (alength args) 1)
          (throw (js/Error. "Property access takes one object")))
        (member-expr obj (.slice member 1) nil))
      (member-expr obj member (compile-many env (.slice args 1))))))

(defn- compile-dot [env items]
  (when (< (alength items) 3)
    (throw (js/Error. ". requires an object and a member")))
  (let [obj (compile-expr env (aget items 1))
        member (aget items 2)]
    (cond
      (symbol? member)
      (if (.startsWith (name member) "-")
        (member-expr obj (.slice (name member) 1) nil)
        (member-expr obj (name member) (compile-many env (.slice items 3))))
      (util/call-form? member)
      (let [parts (forms-of member)
            head (aget parts 0)]
        (when-not (symbol? head)
          (throw (js/Error. ". member must be a symbol")))
        (let [args (js/Array.)
              left (.slice parts 1)
              right (.slice items 3)]
          (loop [i 0]
            (when (< i (alength left))
              (.push args (compile-expr env (aget left i)))
              (recur (inc i))))
          (loop [i 0]
            (when (< i (alength right))
              (.push args (compile-expr env (aget right i)))
              (recur (inc i))))
          (member-expr obj (name head) args)))
      :else (throw (js/Error. ". member must be a symbol")))))

(defn- compile-new [env items]
  (when (< (alength items) 2)
    (throw (js/Error. "new requires a constructor")))
  (let [klass (aget items 1)
        ctor (cond
               (and (symbol? klass) (= (namespace klass) "js"))
               (let [ctor-name (.replace (name klass) #"\.$" "")]
                 (when-not (js-path? ctor-name)
                   (throw (js/Error. (str "Invalid JavaScript constructor: js/" (name klass)))))
                 ctor-name)
               (symbol? klass) (.-expr (resolve-symbol env klass))
               :else (compile-expr env klass))
        args (compile-many env (.slice items 2))]
    (str "new " (wrap-expr ctor) "(" (join-with ", " args) ")")))

(defn- assign-target [env form]
  (cond
    (symbol? form)
    (cond
      (and (nil? (namespace form)) (lookup-local env (name form)))
      (throw (js/Error. "set! of a local is not supported"))
      (= (namespace form) "js")
      (if (js-path? (name form))
        (name form)
        (throw (js/Error. (str "Invalid JavaScript assignment: js/" (name form)))))
      :else (throw (js/Error. "set! target must be a JavaScript property")))
    (not (util/call-form? form)) (throw (js/Error. "set! target must be a JavaScript property"))
    :else
    (let [items (forms-of form)
          head (aget items 0)]
      (cond
        (and (symbol? head) (nil? (namespace head)) (.startsWith (name head) ".-"))
        (member-expr (compile-expr env (aget items 1)) (.slice (name head) 2) nil)
        (and (symbol? head) (= (name head) "."))
        (let [member (aget items 2)]
          (when-not (symbol? member)
            (throw (js/Error. "set! member must be a symbol")))
          (member-expr (compile-expr env (aget items 1))
                       (if (.startsWith (name member) "-") (.slice (name member) 1) (name member))
                       nil))
        :else (throw (js/Error. "set! target must be a JavaScript property"))))))

(defn- compile-set [env items]
  (when (not= (alength items) 3)
    (throw (js/Error. "set! requires a target and a value")))
  (str "(" (assign-target env (aget items 1)) " = " (compile-expr env (aget items 2)) ")"))

(defn- catch-type [env form]
  (cond
    (and (symbol? form) (= (namespace form) "js"))
    (let [ctor-name (.replace (name form) #"\.$" "")]
      (when-not (js-path? ctor-name)
        (throw (js/Error. (str "Invalid catch type: js/" (name form)))))
      ctor-name)
    (and (symbol? form) (nil? (namespace form)) (js-path? (name form))) (name form)
    (symbol? form) (.-expr (resolve-symbol env form))
    :else (throw (js/Error. "catch type must be a class"))))

(defn- compile-try [env items]
  (let [body (js/Array.)
        catches (js/Array.)
        fin (atom nil)]
    (loop [i 1]
      (when (< i (alength items))
        (let [item (aget items i)]
          (cond
            (special-call? item "catch") (.push catches item)
            (special-call? item "finally")
            (do
              (when @fin (throw (js/Error. "try allows only one finally")))
              (reset! fin item))
            :else (.push body item)))
        (recur (inc i))))
    (if (and (= (alength catches) 0) (nil? @fin))
      (compile-body-expr env body)
      (let [ex (fresh env "e")
            body-expr (compile-body-expr env body)
            catch-text (if (= (alength catches) 0)
                         ""
                         (let [lines (js/Array.)]
                           (loop [i 0]
                             (when (< i (alength catches))
                               (let [parts (forms-of (aget catches i))
                                     klass (catch-type env (aget parts 1))
                                     binding (aget parts 2)]
                                 (when-not (and (symbol? binding) (nil? (namespace binding)))
                                   (throw (js/Error. "catch binding must be a simple symbol")))
                                 (let [local (fresh env (name binding))
                                       inner (with-locals env
                                               (fn []
                                                 (.set (.at (.-locals env) -1) (name binding) #js {:js local})
                                                 (compile-body-expr env (.slice parts 3))))]
                                   (.push lines (str "if (" ex " instanceof " klass ") {\nconst " local " = " ex ";\nreturn " inner ";\n}"))))
                               (recur (inc i))))
                           (.push lines (str "throw " ex ";"))
                           (str " catch (" ex ") {\n" (join-with "\n" lines) "\n}")))
            fin-text (if-not @fin
                       ""
                       (let [parts (.slice (forms-of @fin) 1)
                             lines (js/Array.)]
                         (loop [i 0]
                           (when (< i (alength parts))
                             (.push lines (str (compile-expr env (aget parts i)) ";"))
                             (recur (inc i))))
                         (str " finally {\n" (join-with "\n" lines) "\n}")))]
        (str "(() => {\ntry {\nreturn " body-expr ";\n}" catch-text fin-text "\n})()")))))

(defn- compile-top-form [env form]
  (let [raw (util/realize form)]
    (with-loc env raw
      (fn [_own]
        (let [expanded (expand-form env raw)]
          (cond
            (special-call? expanded "do")
            (let [items (.slice (forms-of expanded) 1)]
              (if (= (alength items) 0)
                "null"
                (loop [i 0 expr "null"]
                  (if (>= i (alength items))
                    expr
                    (let [next-expr (compile-top-form env (aget items i))]
                      (when (< i (dec (alength items)))
                        (.push (.-statements env) (str next-expr ";")))
                      (recur (inc i) next-expr))))))
            (special-call? expanded "def") (compile-def env (forms-of expanded))
            (special-call? expanded "defmacro") (compile-defmacro env (forms-of expanded))
            (special-call? expanded "ns")
            (do
              (compile-ns env (forms-of expanded))
              "null")
            :else (compile-expr env expanded)))))))

(defn- compile-program [env source]
  (set! (.-source env) (if (nil? source) "null" (str source)))
  (let [r (reader/make-reader (.-source env) env)]
    (loop [pending "null" seen false]
      (let [form (reader/read r)]
        (if (identical? form reader/eof)
          pending
          (do
            (when seen
              (.push (.-statements env) (str pending ";")))
            (recur (compile-top-form env form) true)))))))

(defn- rel-import [from-file to-file]
  (let [rel0 (.relative node-path (.dirname node-path from-file) to-file)
        rel (if (.startsWith rel0 ".") rel0 (str "./" rel0))]
    (join-with "/" (.split rel (.-sep node-path)))))

(defn- emit-exports [env]
  (let [seen (js/Set.)
        specs (js/Array.)]
    (loop [i 0]
      (when (< i (alength (.-definedHere env)))
        (let [var-info (.get (.-defs env) (aget (.-definedHere env) i))]
          (when (and var-info (not (.-private var-info)) (not (.-macro var-info)) (.-js var-info) (not (.has seen (.-js var-info))))
            (.add seen (.-js var-info))
            (.push specs (str (.-js var-info) " as " (.-exportName var-info)))))
        (recur (inc i))))
    specs))

(defn- encode-vlq [value]
  (loop [vlq (if (neg? value)
               (bit-or (bit-shift-left (- value) 1) 1)
               (bit-shift-left value 1))
         out ""]
    (let [digit (bit-and vlq 31)
          next-vlq (bit-shift-right vlq 5)
          more (pos? next-vlq)
          piece (aget vlq-chars (if more (bit-or digit 32) digit))]
      (if more
        (recur next-vlq (str out piece))
        (str out piece)))))

(defn- decode-markers [raw locs]
  (let [parts (js/Array.)
        by-line (js/Array.)]
    (loop [i 0 line 0 col 0]
      (if (>= i (alength raw))
        #js {:code (.join parts "") :byLine by-line}
        (if (= (.charCodeAt raw i) 0xe000)
          (let [end (.indexOf raw marker-close i)]
            (if (< end 0)
              #js {:code (.join parts "") :byLine by-line}
              (let [loc (aget locs (js/Number (.slice raw (inc i) end)))]
                (when loc
                  (when-not (aget by-line line)
                    (aset by-line line (js/Map.)))
                  (.set (aget by-line line) col #js {:line (dec (.-line loc))
                                                     :column (js/Math.max 0 (dec (.-column loc)))}))
                (recur (inc end) line col))))
          (let [ch (aget raw i)]
            (.push parts ch)
            (if (= ch "\n")
              (recur (inc i) (inc line) 0)
              (recur (inc i) line (inc col)))))))))

(defn- encode-mappings [by-line]
  (let [lines (js/Array.)
        src-line (atom 0)
        src-col (atom 0)]
    (loop [i 0]
      (when (< i (alength by-line))
        (let [line-map (aget by-line i)
              segs (if line-map
                     (let [entries (js/Array.from (.entries line-map))]
                       (.sort entries (fn [a b] (- (aget a 0) (aget b 0))))
                       entries)
                     (js/Array.))
              parts (js/Array.)
              gen-col (atom 0)]
          (loop [j 0]
            (when (< j (alength segs))
              (let [pair (aget segs j)
                    col (aget pair 0)
                    loc (aget pair 1)]
                (.push parts (str (encode-vlq (- col @gen-col))
                                  (encode-vlq 0)
                                  (encode-vlq (- (.-line loc) @src-line))
                                  (encode-vlq (- (.-column loc) @src-col))))
                (reset! gen-col col)
                (reset! src-line (.-line loc))
                (reset! src-col (.-column loc)))
              (recur (inc j))))
          (.push lines (join-with "," parts)))
        (recur (inc i))))
    (loop []
      (when (and (pos? (alength lines)) (= (aget lines (dec (alength lines))) ""))
        (.pop lines)
        (recur)))
    (join-with ";" lines)))

(defn- emit-module [env out-file]
  (let [lines (js/Array.)]
    (.push lines (str "import * as $$RT from " (js/JSON.stringify (rel-import out-file runtime-file)) ";"))
    (loop [i 0]
      (when (< i (alength (.-imports env)))
        (let [dep (aget (.-imports env) i)]
          (.push lines (str "import * as " (.-local dep) " from " (js/JSON.stringify (rel-import out-file (.-file dep))) ";")))
        (recur (inc i))))
    (loop [i 0]
      (when (< i (alength (.-statements env)))
        (.push lines (aget (.-statements env) i))
        (recur (inc i))))
    (let [specs (emit-exports env)]
      (when (pos? (alength specs))
        (.push lines (str "export { " (join-with ", " specs) " };"))))
    (let [raw (str (join-with "\n" lines) "\n")
          decoded (decode-markers raw (.-locs env))
          mappings (if (and (.-file env) (pos? (alength (.-byLine decoded))))
                     (encode-mappings (.-byLine decoded))
                     "")]
      (if (or (not (.-file env)) (= mappings ""))
        #js {:code (.-code decoded) :map nil}
        (let [rel (join-with "/" (.split (.relative node-path (.dirname node-path out-file) (.-file env)) (.-sep node-path)))
              source-map #js {:version 3
                              :file (.basename node-path out-file)
                              :sources #js [rel]
                              :sourcesContent #js [(or (.-source env) "")]
                              :names #js []
                              :mappings mappings}]
          #js {:code (str (.-code decoded) "//# sourceMappingURL=" (.basename node-path out-file) ".map\n")
               :map source-map})))))

(defn- write-module [env out-file]
  (let [emitted (emit-module env out-file)]
    (.writeFileSync node-fs out-file (.-code emitted))
    (when (.-map emitted)
      (.writeFileSync node-fs (str out-file ".map") (js/JSON.stringify (.-map emitted))))
    emitted))

(defn execute [source & args]
  (let [options (or (first args) #js {})
        given (opt options :env "env")
        env (if given
              given
              (create-env #js {:mode (or (opt options :mode "mode") "eval")
                               :vars (opt options :vars "vars")
                               :sourcePaths (opt options :source-paths "sourcePaths")
                               :outDir (opt options :out-dir "outDir")
                               :file (opt options :file "file")}))]
    (set! (.-nextUnit env) (inc (.-nextUnit env)))
    (set! (.-unit env) (.-nextUnit env))
    (let [snap (snapshot-env env)
          start (alength (.-statements env))
          last (try
                 (compile-program env source)
                 (catch js/Error error
                   (restore-env env snap)
                   (throw error)))
          code (str (join-with "\n" (.slice (.-statements env) start)) "\nreturn " last ";")
          f (try
              (js/Function. "rt" "vars" code)
              (catch js/Error error
                (restore-env env snap)
                (throw (js/Error. (str (.-message error) "\n--- generated ---\n" code)))))]
      (f (runtime-namespace) (.-vars env)))))

(defn transpile [source & args]
  (let [options (or (first args) #js {})
        output-file (or (opt options :output-file "outputFile")
                        (.join node-path (or (opt options :out-dir "outDir") "out") "program.js"))
        out-dir (or (opt options :out-dir "outDir") (.dirname node-path output-file))
        file (opt options :file "file")
        base (opt options :source-paths "sourcePaths")
        paths (if base (util/to-array base) #js [(js/process.cwd)])]
    (when file
      (.unshift paths (.dirname node-path (.resolve node-path file))))
    (let [env (create-env #js {:mode "module" :outDir out-dir :file file :sourcePaths paths})
          snap (snapshot-env env)]
      (try
        (let [last (compile-program env source)]
          (when (not= last "null")
            (.push (.-statements env) (str last ";")))
          (let [emitted (emit-module env output-file)]
            #js {:code (.-code emitted)
                 :map (.-map emitted)
                 :ns (.-ns env)
                 :outputFile output-file}))
        (catch js/Error error
          (restore-env env snap)
          (throw error))))))

(defn compile-file [input-file output-file & args]
  (let [options (or (first args) #js {})
        source (.readFileSync node-fs input-file "utf8")
        out-dir (or (opt options :out-dir "outDir") (.dirname node-path output-file))
        sp (opt options :source-paths "sourcePaths")
        result (transpile source #js {:file input-file
                                       :outputFile output-file
                                       :outDir out-dir
                                       :sourcePaths (or sp #js [(js/process.cwd)])})]
    (.mkdirSync node-fs (.dirname node-path output-file) #js {:recursive true})
    (.writeFileSync node-fs output-file (.-code result))
    (when (.-map result)
      (.writeFileSync node-fs (str output-file ".map") (js/JSON.stringify (.-map result))))
    result))
