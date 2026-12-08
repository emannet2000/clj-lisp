(ns clj-lisp.reader
  (:require [clj-lisp.registry :as reg]
            [clj-lisp.util :as util]))

(def eof (js/Symbol.for "clj-lisp.eof"))
(def ^:private continue (js/Symbol "continue"))
(def ^:private none (js/Symbol "none"))
(def ^:private auto-id (atom 0))

(def ^:private macro-chars "\"';@^`~()[]{}\\%#")
(def ^:private simple-escapes {"n" "\n" "t" "\t" "r" "\r" "b" "\b" "f" "\f" "\\" "\\" "\"" "\""})
(def ^:private named-chars {"newline" "\n" "space" " " "tab" "\t" "return" "\r" "backspace" "\b" "formfeed" "\f"})
(def ^:private ratio-re #"^[-+]?[0-9]+/[0-9]+$")
(def ^:private hex-re #"^[-+]?0[xX][0-9a-fA-F]+$")
(def ^:private decimal-re #"^[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?$")
(def ^:private number-re #"^[-+]?(?:\d|\.\d)")
(def ^:private arg-re #"^%(?:(&)|([1-9][0-9]*))?$")
(def ^:private unicode-char-re #"^u[0-9a-fA-F]{4}$")

(declare next-auto-id fail whitespace? digit? macro-char? terminating-macro? peek-ch read1 unread
         read-token skip-whitespace skip-line match-number looks-like-number? check-name symbol-token
         keyword-token interpret-token fill-refers default-resolver make-reader read-delimited read-list
         finish-map read-string-literal read-char-literal read-regex read-set garg read-arg read-anon-fn
         read-symbolic read-cond qualify-map-key read-namespaced-map read-meta read-unquote call-like?
         named-call? unquote? unquote-splicing? core-name? expand-concat resolve-quoted-symbol
         sq-expand-list with-quoted-meta syntax-quote read-syntax-quote read-dispatch read-macro read
         read-number read-form read-all read-string read-one form-complete)

(defn- next-auto-id []
  (swap! auto-id inc))

(defn- fail [r message]
  (let [file (when-let [resolver (.-resolver r)] (.-file resolver))
        error (if file
                (js/Error. (str file ":" (.-line r) ":" (.-col r) ": " message))
                (js/Error. (str message " (" (.-line r) ":" (.-col r) ")")))]
    (when file (set! (.-located error) true))
    (throw error)))

(defn- whitespace? [ch]
  (or (= ch ",") (= ch " ") (= ch "\n") (= ch "\r") (= ch "\t") (= ch "\f")))

(defn- digit? [ch]
  (and (some? ch)
       (let [code (.charCodeAt ch 0)]
         (and (>= code 48) (<= code 57)))))

(defn- macro-char? [ch]
  (and (some? ch) (.includes macro-chars ch)))

(defn- terminating-macro? [ch]
  (and (not= ch "#") (not= ch "'") (not= ch "%") (macro-char? ch)))

(defn- peek-ch [r]
  (if (< (.-i r) (.-length (.-s r)))
    (aget (.-s r) (.-i r))
    nil))

(defn- read1 [r]
  (if (>= (.-i r) (.-length (.-s r)))
    nil
    (let [ch (aget (.-s r) (.-i r))]
      (set! (.-i r) (inc (.-i r)))
      (set! (.-prevLine r) (.-line r))
      (set! (.-prevCol r) (.-col r))
      (if (= ch "\n")
        (do (set! (.-line r) (inc (.-line r)))
            (set! (.-col r) 1))
        (set! (.-col r) (inc (.-col r))))
      ch)))

(defn- unread [r]
  (when (pos? (.-i r))
    (set! (.-i r) (dec (.-i r)))
    (set! (.-line r) (.-prevLine r))
    (set! (.-col r) (.-prevCol r))))

(defn- read-token [r init]
  (loop [token init]
    (let [ch (peek-ch r)]
      (if (or (nil? ch) (whitespace? ch) (terminating-macro? ch))
        token
        (recur (str token (read1 r)))))))

(defn- skip-whitespace [r]
  (loop []
    (let [ch (peek-ch r)]
      (when (and (some? ch) (whitespace? ch))
        (read1 r)
        (recur)))))

(defn- skip-line [r]
  (loop []
    (let [ch (read1 r)]
      (when (and (some? ch) (not= ch "\n"))
        (recur)))))

(defn- match-number [token fail-fn]
  (cond
    (.test ratio-re token) (fail-fn (str "Ratios are not supported: " token))
    (.test hex-re token)
    (let [sign (if (.startsWith token "-") -1 1)
          digits (.replace token #"^[-+]?0[xX]" "")]
      (* sign (js/Number.parseInt digits 16)))
    (.test decimal-re token) (js/Number token)
    :else (fail-fn (str "Invalid number: " token))))

(defn- looks-like-number? [token]
  (.test number-re token))

(defn- check-name [text r]
  (when (or (nil? text) (= text ""))
    (fail r "Invalid symbol"))
  (let [first-char (aget (js/Array.from text) 0)]
    (when (digit? first-char)
      (fail r (str "Invalid symbol: " text)))
    (when (or (= first-char ":") (.includes text ":"))
      (fail r (str "Invalid symbol: " text))))
  text)

(defn- symbol-token [r token]
  (if (= token "/")
    (symbol "/")
    (let [slash (.indexOf token "/")]
      (if (neg? slash)
        (symbol (check-name token r))
        (do
          (when (or (zero? slash) (not= slash (.lastIndexOf token "/")))
            (fail r (str "Invalid symbol: " token)))
          (let [ns-part (.slice token 0 slash)
                sym-name (.slice token (inc slash))]
            (when (= sym-name "")
              (fail r (str "Invalid symbol: " token)))
            (symbol (check-name ns-part r)
                    (if (= sym-name "/") sym-name (check-name sym-name r)))))))))

(defn- keyword-token [r token]
  (cond
    (or (= token ":") (= token "::")) (fail r (str "Invalid keyword: " token))
    (.startsWith token "::")
    (let [body (.slice token 2)
          slash (.indexOf body "/")
          resolver (.-resolver r)]
      (if (neg? slash)
        (keyword (or (.-ns resolver) "user") (check-name body r))
        (let [alias (.slice body 0 slash)
              sym-name (.slice body (inc slash))
              resolved (.get (.-aliases resolver) alias)]
          (when-not resolved
            (fail r (str "Unknown auto-resolved namespace alias: " alias)))
          (keyword resolved (check-name sym-name r)))))
    :else
    (let [sym (symbol-token r (.slice token 1))]
      (keyword (namespace sym) (name sym)))))

(defn- interpret-token [r token]
  (cond
    (= token "nil") nil
    (= token "true") true
    (= token "false") false
    (.startsWith token ":") (keyword-token r token)
    (looks-like-number? token) (match-number token (fn [message] (fail r message)))
    :else (symbol-token r token)))

(defn- fill-refers [refers names ns-name]
  (loop [s (seq names)]
    (when s
      (let [sym-name (first s)]
        (.set refers sym-name #js {:ns ns-name :name sym-name})
        (recur (next s)))))
  refers)

(defn default-resolver
  ([] (default-resolver "user"))
  ([ns-name]
   (let [refers (fill-refers (js/Map.) (keys reg/core-fns) "cljs.core")]
     (fill-refers refers reg/core-macros "cljs.core")
     #js {:ns ns-name :aliases (js/Map.) :refers refers})))

(defn make-reader [source resolver]
  #js {:s (str source)
       :i 0
       :line 1
       :col 1
       :prevLine 1
       :prevCol 1
       :resolver (or resolver (default-resolver))
       :argEnv nil
       :gensymEnv nil})

(defn- read-delimited [r end]
  (let [start-line (.-line r)
        forms (js/Array.)]
    (loop []
      (skip-whitespace r)
      (when (nil? (peek-ch r))
        (fail r (str "EOF while reading, starting at line " start-line)))
      (if (= (peek-ch r) end)
        (do (read1 r) forms)
        (do (.push forms (read-form r))
            (recur))))))

(defn- read-list [r]
  (let [line (.-line r)
        column (dec (.-col r))
        forms (read-delimited r ")")]
    (if (zero? (alength forms))
      (list)
      (with-meta (apply list (seq forms)) (hash-map :line line :column column)))))

(defn- finish-map [r forms]
  (when (odd? (alength forms))
    (fail r "Map literal must contain an even number of forms"))
  (apply hash-map (seq forms)))

(defn- read-string-literal [r]
  (loop [out ""]
    (let [ch (read1 r)]
      (when (nil? ch) (fail r "EOF while reading string"))
      (cond
        (= ch "\"") out
        (not= ch "\\") (recur (str out ch))
        :else
        (let [esc (read1 r)]
          (when (nil? esc) (fail r "EOF while reading string escape"))
          (let [simple (get simple-escapes esc)]
            (cond
              (some? simple) (recur (str out simple))
              (= esc "u")
              (let [hex (loop [i 0 acc ""]
                          (if (< i 4)
                            (let [hex-ch (read1 r)]
                              (when (nil? hex-ch) (fail r "EOF in unicode escape"))
                              (recur (inc i) (str acc hex-ch)))
                            acc))
                    code (js/Number.parseInt hex 16)]
                (when (js/Number.isNaN code)
                  (fail r (str "Invalid unicode escape: \\u" hex)))
                (recur (str out (js/String.fromCharCode code))))
              :else (recur (str out esc)))))))))

(defn- read-char-literal [r]
  (let [ch (read1 r)]
    (when (nil? ch) (fail r "EOF while reading character"))
    (let [token (read-token r ch)
          named (get named-chars token)]
      (cond
        (= (.-length token) 1) (char token)
        (some? named) (char named)
        (.test unicode-char-re token)
        (char (js/String.fromCharCode (js/Number.parseInt (.slice token 1) 16)))
        :else (fail r (str "Unsupported character: \\" token))))))

(defn- read-regex [r]
  (let [pattern (loop [out ""]
                  (let [ch (read1 r)]
                    (when (nil? ch) (fail r "EOF while reading regex"))
                    (cond
                      (= ch "\"") out
                      (= ch "\\")
                      (let [esc (read1 r)]
                        (when (nil? esc) (fail r "EOF while reading regex"))
                        (recur (str out "\\" esc)))
                      :else (recur (str out ch)))))]
    (try
      (js/RegExp. pattern)
      (catch js/Error error
        (fail r (str "Invalid regex: " (.-message error)))))))

(defn- read-set [r]
  (let [forms (read-delimited r "}")]
    (loop [i 0 coll (hash-set)]
      (if (>= i (alength forms))
        coll
        (let [form (aget forms i)]
          (when (contains? coll form)
            (fail r (str "Duplicate key in set: " (pr-str form))))
          (recur (inc i) (conj coll form)))))))

(defn- garg [n]
  (symbol (str (if (= n -1) "rest" (str "p" n)) "__" (next-auto-id) "#")))

(defn- read-arg [r]
  (let [token (read-token r "%")]
    (if-not (.-argEnv r)
      (interpret-token r token)
      (let [matched (.exec arg-re token)]
        (when (nil? matched)
          (fail r "arg literal must be %, %& or %integer"))
        (let [n (cond
                  (some? (aget matched 1)) -1
                  (some? (aget matched 2)) (js/Number (aget matched 2))
                  :else 1)
              env (.-argEnv r)]
          (when-not (.has env n)
            (let [prefix (if (= n -1) "rest" (str "p" n))]
              (.set env n (symbol (str prefix "__" (next-auto-id) "#")))))
          (.get env n))))))

(defn- read-anon-fn [r]
  (when (.-argEnv r) (fail r "Nested #()s are not allowed"))
  (unread r)
  (set! (.-argEnv r) (js/Map.))
  (try
    (let [form (read-form r)
          high (atom 0)
          rest-sym (atom nil)]
      (.forEach (.-argEnv r)
                (fn [value key]
                  (if (= key -1)
                    (reset! rest-sym value)
                    (swap! high js/Math.max key))))
      (let [params (js/Array.)]
        (loop [i 1]
          (when (<= i @high)
            (.push params (or (.get (.-argEnv r) i) (garg i)))
            (recur (inc i))))
        (when @rest-sym
          (.push params (symbol "&"))
          (.push params @rest-sym))
        (list (symbol "fn*") (apply vector (seq params)) form)))
    (finally
      (set! (.-argEnv r) nil))))

(defn- read-symbolic [r]
  (let [form (read-form r)]
    (cond
      (and (symbol? form) (nil? (namespace form)) (= (name form) "Inf")) js/Infinity
      (and (symbol? form) (nil? (namespace form)) (= (name form) "-Inf")) js/Number.NEGATIVE_INFINITY
      (and (symbol? form) (nil? (namespace form)) (= (name form) "NaN")) js/NaN
      :else (fail r (str "Unknown symbolic value: ##" (pr-str form))))))

(defn- read-cond [r]
  (let [splicing (when (= (peek-ch r) "@") (read1 r) true)]
    (skip-whitespace r)
    (when (not= (peek-ch r) "(")
      (fail r "Reader conditional body must be a list"))
    (read1 r)
    (let [forms (read-delimited r ")")]
      (when (odd? (alength forms))
        (fail r "Reader conditional requires feature/form pairs"))
      (loop [i 0]
        (if (>= i (alength forms))
          continue
          (let [feature (aget forms i)]
            (when-not (keyword? feature)
              (fail r "Reader conditional feature must be a keyword"))
            (if (and (nil? (namespace feature))
                     (or (= (name feature) "cljs") (= (name feature) "default")))
              (do (when splicing (fail r "Splicing reader conditionals are not supported"))
                  (aget forms (inc i)))
              (recur (+ i 2)))))))))

(defn- qualify-map-key [k ns-name]
  (cond
    (keyword? k)
    (cond
      (nil? (namespace k)) (keyword ns-name (name k))
      (= (namespace k) "_") (keyword (name k))
      :else k)
    (symbol? k)
    (cond
      (nil? (namespace k)) (symbol ns-name (name k))
      (= (namespace k) "_") (symbol (name k))
      :else k)
    :else k))

(defn- read-namespaced-map [r]
  (let [resolver (.-resolver r)
        ns-name (if (= (peek-ch r) ":")
                  (do
                    (read1 r)
                    (if (= (peek-ch r) "{")
                      (or (.-ns resolver) "user")
                      (let [alias (read-form r)]
                        (when-not (and (symbol? alias) (nil? (namespace alias)))
                          (fail r "Invalid namespace alias in namespaced map"))
                        (let [resolved (.get (.-aliases resolver) (name alias))]
                          (when-not resolved
                            (fail r (str "Unknown auto-resolved namespace alias: " (name alias))))
                          resolved))))
                  (let [sym-form (read-form r)]
                    (when-not (and (symbol? sym-form) (nil? (namespace sym-form)))
                      (fail r "Namespaced map must specify a namespace"))
                    (name sym-form)))]
    (skip-whitespace r)
    (when (not= (peek-ch r) "{")
      (fail r "Namespaced map literal must be a map"))
    (read1 r)
    (let [forms (read-delimited r "}")]
      (when (odd? (alength forms))
        (fail r "Namespaced map literal must contain an even number of forms"))
      (let [pairs (js/Array.)]
        (loop [i 0]
          (when (< i (alength forms))
            (.push pairs (qualify-map-key (aget forms i) ns-name))
            (.push pairs (aget forms (inc i)))
            (recur (+ i 2))))
        (apply hash-map (seq pairs))))))

(defn- read-meta [r]
  (let [meta-form (read-form r)
        meta-map (cond
                   (or (symbol? meta-form) (string? meta-form)) (hash-map :tag meta-form)
                   (keyword? meta-form) (hash-map meta-form true)
                   (map? meta-form) meta-form
                   :else (fail r "Metadata must be a symbol, keyword, string, or map"))
        form (read-form r)]
    (when-not (util/can-meta? form)
      (fail r "Metadata can only be applied to collections and symbols"))
    (let [existing (meta form)
          merged (if (map? existing)
                   (loop [s (seq meta-map)
                          acc existing]
                     (if s
                       (let [entry (first s)]
                         (recur (next s) (assoc acc (first entry) (second entry))))
                       acc))
                   meta-map)]
      (with-meta form merged))))

(defn- read-unquote [r]
  (if (= (peek-ch r) "@")
    (do (read1 r) (list (symbol "cljs.core" "unquote-splicing") (read-form r)))
    (list (symbol "cljs.core" "unquote") (read-form r))))

(defn- call-like? [form]
  (or (list? form) (= (util/js-class form) "Cons")))

(defn- named-call? [form sym-name]
  (and (call-like? form)
       (let [head (first form)]
         (and (symbol? head) (= (namespace head) "cljs.core") (= (name head) sym-name)))))

(defn- unquote? [form] (named-call? form "unquote"))
(defn- unquote-splicing? [form] (named-call? form "unquote-splicing"))

(defn- core-name? [sym-name]
  (or (contains? reg/core-fns sym-name) (contains? reg/core-macros sym-name)))

(defn- expand-concat [parts]
  (cons (symbol "cljs.core" "concat") parts))

(defn- resolve-quoted-symbol [r sym]
  (cond
    (and (nil? (namespace sym)) (.endsWith (name sym) "#"))
    (do
      (when-not (.-gensymEnv r)
        (fail r "Gensym literal not in syntax-quote"))
      (let [existing (.get (.-gensymEnv r) (name sym))]
        (or existing
            (let [generated (symbol (str (.slice (name sym) 0 (dec (.-length (name sym))))
                                         "__" (next-auto-id) "__auto__"))]
              (.set (.-gensymEnv r) (name sym) generated)
              generated))))
    (and (nil? (namespace sym))
         (or (.endsWith (name sym) ".") (.startsWith (name sym) ".")))
    sym
    (namespace sym)
    (let [aliased (.get (.-aliases (.-resolver r)) (namespace sym))]
      (if aliased (symbol aliased (name sym)) sym))
    :else
    (let [referred (when-let [refers (.-refers (.-resolver r))]
                     (.get refers (name sym)))]
      (cond
        referred (symbol (.-ns referred) (.-name referred))
        (core-name? (name sym)) (symbol "cljs.core" (name sym))
        :else (symbol (or (.-ns (.-resolver r)) "user") (name sym))))))

(defn- sq-expand-list [r items]
  (let [parts (js/Array.)]
    (loop [i 0]
      (when (< i (alength items))
        (let [item (aget items i)]
          (.push parts (cond
                         (unquote? item) (list (symbol "cljs.core" "list") (second item))
                         (unquote-splicing? item) (second item)
                         :else (list (symbol "cljs.core" "list") (syntax-quote r item))))
          (recur (inc i)))))
    (apply list (seq parts))))

(defn- with-quoted-meta [r form ret]
  (let [form-meta (meta form)]
    (if (and (map? form-meta) (pos? (count form-meta)))
      (let [kept (dissoc form-meta :line :column)]
        (if (pos? (count kept))
          (list (symbol "cljs.core" "with-meta") ret (syntax-quote r kept))
          ret))
      ret)))

(defn- syntax-quote [r form]
  (let [ret (cond
              (and (symbol? form) (nil? (namespace form)) (contains? reg/specials (name form)))
              (list (symbol "quote") form)
              (symbol? form)
              (list (symbol "quote") (resolve-quoted-symbol r form))
              (unquote? form) (second form)
              (unquote-splicing? form) (fail r "unquote-splicing outside of a sequence")
              (map? form)
              (let [flat (js/Array.)]
                (loop [s (seq form)]
                  (when s
                    (let [entry (first s)]
                      (.push flat (first entry))
                      (.push flat (second entry))
                      (recur (next s)))))
                (list (symbol "cljs.core" "apply")
                      (symbol "cljs.core" "hash-map")
                      (list (symbol "cljs.core" "seq") (expand-concat (sq-expand-list r flat)))))
              (util/js-lit? form) form
              (vector? form)
              (list (symbol "cljs.core" "apply")
                    (symbol "cljs.core" "vector")
                    (list (symbol "cljs.core" "seq") (expand-concat (sq-expand-list r (util/to-array form)))))
              (set? form)
              (list (symbol "cljs.core" "apply")
                    (symbol "cljs.core" "hash-set")
                    (list (symbol "cljs.core" "seq") (expand-concat (sq-expand-list r (util/to-array form)))))
              (call-like? form)
              (if (nil? (seq form))
                (list (symbol "cljs.core" "list"))
                (list (symbol "cljs.core" "seq") (expand-concat (sq-expand-list r (util/to-array form)))))
              (or (keyword? form) (number? form) (string? form) (char? form)) form
              (or (nil? form) (true? form) (false? form)) form
              (regexp? form) form
              :else (list (symbol "quote") form))]
    (if (or (unquote? form) (unquote-splicing? form))
      ret
      (with-quoted-meta r form ret))))

(defn- read-syntax-quote [r]
  (let [prev (.-gensymEnv r)]
    (set! (.-gensymEnv r) (js/Map.))
    (try
      (syntax-quote r (read-form r))
      (finally
        (set! (.-gensymEnv r) prev)))))

(defn- read-dispatch [r]
  (let [ch (read1 r)]
    (when (nil? ch) (fail r "EOF while reading dispatch"))
    (cond
      (= ch "{") (read-set r)
      (= ch "(") (read-anon-fn r)
      (= ch "\"") (read-regex r)
      (= ch "_") (do (read-form r) continue)
      (= ch "'") (list (symbol "var") (read-form r))
      (= ch "!") (do (skip-line r) continue)
      (= ch "^") (read-meta r)
      (= ch "#") (read-symbolic r)
      (= ch "?") (read-cond r)
      (= ch ":") (read-namespaced-map r)
      (= ch "<") (fail r "Unreadable form")
      :else
      (do (unread r)
          (let [tag (read-form r)
                form (read-form r)]
            (if (and (symbol? tag) (nil? (namespace tag)) (= (name tag) "js"))
              ((.-jsLit (runtime-namespace)) form)
              (fail r (str "No reader function for tag " (pr-str tag)))))))))

(defn- read-macro [r ch]
  (cond
    (= ch "\"") (read-string-literal r)
    (= ch ";") (do (skip-line r) continue)
    (= ch "'") (list (symbol "quote") (read-form r))
    (= ch "@") (list (symbol "deref") (read-form r))
    (= ch "^") (read-meta r)
    (= ch "`") (read-syntax-quote r)
    (= ch "~") (read-unquote r)
    (= ch "(") (read-list r)
    (= ch ")") (fail r "Unmatched delimiter: )")
    (= ch "[") (apply vector (seq (read-delimited r "]")))
    (= ch "]") (fail r "Unmatched delimiter: ]")
    (= ch "{") (finish-map r (read-delimited r "}"))
    (= ch "}") (fail r "Unmatched delimiter: }")
    (= ch "\\") (read-char-literal r)
    (= ch "%") (read-arg r)
    (= ch "#") (read-dispatch r)
    :else none))

(defn read [r]
  (loop []
    (let [ch (read1 r)]
      (cond
        (nil? ch) eof
        (whitespace? ch) (recur)
        (digit? ch) (read-number r ch)
        (and (or (= ch "+") (= ch "-")) (digit? (peek-ch r))) (read-number r ch)
        :else
        (let [macro (read-macro r ch)]
          (cond
            (identical? macro continue) (recur)
            (identical? macro none) (interpret-token r (read-token r ch))
            :else macro))))))

(defn- read-number [r init]
  (loop [token init]
    (let [ch (peek-ch r)]
      (if (or (nil? ch) (whitespace? ch) (macro-char? ch))
        (match-number token (fn [message] (fail r message)))
        (recur (str token (read1 r)))))))

(defn- read-form [r]
  (let [form (read r)]
    (when (identical? form eof) (fail r "EOF while reading"))
    form))

(defn- read-all [r]
  (let [forms (js/Array.)]
    (loop []
      (let [form (read r)]
        (if (identical? form eof)
          forms
          (do (.push forms form)
              (recur)))))))

(defn read-string
  ([source] (read-string source nil))
  ([source resolver]
   (apply vector (seq (read-all (make-reader source (or resolver (default-resolver))))))))

(defn read-one
  ([source] (read-one source nil))
  ([source resolver]
   (let [form (read (make-reader source (or resolver (default-resolver))))]
     (if (identical? form eof) nil form))))

(defn form-complete [source resolver]
  (try
    (let [r (make-reader source (or resolver (default-resolver)))]
      (loop []
        (if (identical? (read r) eof)
          true
          (recur))))
    (catch js/Error error
      (not (.includes (str (.-message error)) "EOF while reading")))))
