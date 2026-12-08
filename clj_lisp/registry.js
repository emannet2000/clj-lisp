import * as $$RT from "../src/runtime.js";
null;
var specials_545 = $$RT.hashSet("def", "if", "do", "quote", "recur", "fn*", "let*", "loop*", "try", "throw", "new", "set!", ".", "var", "catch", "finally", "&", "defmacro", "ns");
specials_545;
var core_fns_546 = $$RT.hashMap("+", "add", "-", "sub", "*", "mul", "/", "div", "quot", "quot", "rem", "rem", "mod", "mod", "inc", "inc", "dec", "dec", "max", "max", "min", "min", "abs", "abs", "=", "eq", "==", "numEq", "not=", "notEq", "<", "lt", ">", "gt", "<=", "lte", ">=", "gte", "compare", "compare", "not", "not", "nil?", "isNil", "true?", "isTrue", "false?", "isFalse", "some?", "isSome", "boolean", "toBoolean", "boolean?", "isBoolean", "number?", "isNumber", "integer?", "isInteger", "int?", "isInteger", "float?", "isFloat", "string?", "isString", "keyword?", "isKeyword", "symbol?", "isSymbol", "ident?", "isIdent", "fn?", "isFn", "ifn?", "isIfn", "coll?", "isColl", "seq?", "isSeq", "list?", "isList", "vector?", "isVector", "map?", "isMap", "set?", "isSet", "sequential?", "isSequential", "associative?", "isAssociative", "counted?", "isCounted", "seqable?", "isSeqable", "empty?", "isEmpty", "not-empty", "notEmpty", "zero?", "isZero", "pos?", "isPos", "neg?", "isNeg", "even?", "isEven", "odd?", "isOdd", "char?", "isChar", "regexp?", "isRegexp", "instance?", "isInstance", "identical?", "identical", "distinct?", "distinctPred", "any?", "anyPred", "seq", "seq", "first", "first", "second", "second", "third", "third", "rest", "rest", "next", "next", "ffirst", "ffirst", "fnext", "fnext", "nfirst", "nfirst", "nnext", "nnext", "cons", "cons", "conj", "conj", "count", "count", "nth", "nth", "nthrest", "nthrest", "nthnext", "nthnext", "take", "take", "drop", "drop", "take-while", "takeWhile", "drop-while", "dropWhile", "take-nth", "takeNth", "take-last", "takeLast", "drop-last", "dropLast", "split-at", "splitAt", "split-with", "splitWith", "map", "map", "map-indexed", "mapIndexed", "filter", "filter", "remove", "remove", "keep", "keep", "keep-indexed", "keepIndexed", "mapcat", "mapcat", "reduce", "reduce", "reduce-kv", "reduceKv", "reduced", "reduced", "reduced?", "isReduced", "reductions", "reductions", "concat", "concat", "apply", "apply", "range", "range", "repeat", "repeat", "repeatedly", "repeatedly", "iterate", "iterate", "cycle", "cycle", "interpose", "interpose", "interleave", "interleave", "reverse", "reverse", "distinct", "distinct", "dedupe", "dedupe", "partition", "partition", "partition-all", "partitionAll", "partition-by", "partitionBy", "flatten", "flatten", "last", "last", "butlast", "butlast", "replace", "replace", "group-by", "groupBy", "frequencies", "frequencies", "sort", "sort", "sort-by", "sortBy", "vec", "vec", "set", "set", "list", "list", "list*", "listStar", "vector", "vector", "hash-map", "hashMap", "hash-set", "hashSet", "array-map", "hashMap", "into", "into", "empty", "empty", "zipmap", "zipmap", "get", "get", "get-in", "getIn", "assoc", "assoc", "assoc-in", "assocIn", "dissoc", "dissoc", "update", "update", "update-in", "updateIn", "contains?", "contains", "find", "find", "keys", "keys", "vals", "vals", "select-keys", "selectKeys", "merge", "merge", "merge-with", "mergeWith", "disj", "disj", "peek", "peek", "pop", "pop", "subvec", "subvec", "key", "keyOf", "val", "valOf", "meta", "meta", "with-meta", "withMeta", "vary-meta", "varyMeta", "identity", "identity", "constantly", "constantly", "comp", "comp", "partial", "partial", "complement", "complement", "juxt", "juxt", "fnil", "fnil", "every-pred", "everyPred", "some-fn", "someFn", "memoize", "memoize", "trampoline", "trampoline", "every?", "every", "not-every?", "notEvery", "some", "some", "not-any?", "notAny", "atom", "atom", "swap!", "swap", "reset!", "reset", "compare-and-set!", "compareAndSet", "deref", "deref", "add-watch", "addWatch", "remove-watch", "removeWatch", "delay?", "isDelay", "force", "force", "realized?", "isRealized", "delay*", "delayStar", "lazy-seq*", "lazySeq", "str", "str", "name", "name_", "namespace", "namespace_", "subs", "subs", "pr-str", "prStr", "prn", "prn", "println", "println", "print", "print", "println-str", "printlnStr", "hash", "hash", "rand", "rand", "rand-int", "randInt", "bit-and", "bitAnd", "bit-or", "bitOr", "bit-xor", "bitXor", "bit-not", "bitNot", "bit-shift-left", "bitShiftLeft", "bit-shift-right", "bitShiftRight", "aget", "aget", "aset", "aset", "alength", "alength", "aclone", "aclone", "make-array", "makeArray", "keyword", "keyword", "symbol", "symbol", "char", "char", "gensym", "gensym", "doall", "doall", "dorun", "dorun", "clj->js", "cljToJs", "js->clj", "jsToClj", "ex-info", "exInfo", "ex-data", "exData", "re-find", "reFind", "re-seq", "reSeq", "re-matches", "reMatches", "runtime-namespace", "runtimeNamespace");
core_fns_546;
var string_fns_547 = $$RT.hashMap("join", "join", "split", "split", "blank?", "blank", "upper-case", "upperCase", "lower-case", "lowerCase", "trim", "trim", "triml", "triml", "trimr", "trimr", "includes?", "includes", "starts-with?", "startsWith", "ends-with?", "endsWith", "replace", "replace", "index-of", "indexOf", "last-index-of", "lastIndexOf", "reverse", "reverse", "capitalize", "capitalize");
string_fns_547;
var set_fns_548 = $$RT.hashMap("union", "union", "intersection", "intersection", "difference", "difference", "subset?", "isSubset", "superset?", "isSuperset", "select", "select", "project", "project", "rename-keys", "renameKeys", "map-invert", "mapInvert");
set_fns_548;
var core_macros_549 = $$RT.hashSet("defn", "defn-", "fn", "let", "loop", "when", "when-not", "when-let", "when-some", "when-first", "if-not", "if-let", "if-some", "cond", "condp", "case", "and", "or", "->", "->>", "some->", "some->>", "as->", "cond->", "cond->>", "comment", "doto", "..", "time", "assert", "delay", "for", "doseq", "dotimes", "declare", "lazy-seq");
core_macros_549;
var builtin_ns_550 = $$RT.hashSet("cljs.core", "clojure.core", "clojure.string", "cljs.string", "clojure.set", "cljs.set");
builtin_ns_550;
var builtin_runtime_ns_556 = (function builtin_runtime_ns_551(ns_name_552) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "builtin-runtime-ns");
while (true) {
if ($$RT.truthy((() => {
const or__43_553 = $$RT.eq(ns_name_552, "clojure.string");
return ($$RT.truthy(or__43_553) ? (or__43_553) : ($$RT.eq(ns_name_552, "cljs.string")));
})())) {
return "clojure_string";
} else {
if ($$RT.truthy((() => {
const or__44_554 = $$RT.eq(ns_name_552, "clojure.set");
return ($$RT.truthy(or__44_554) ? (or__44_554) : ($$RT.eq(ns_name_552, "cljs.set")));
})())) {
return "clojure_set";
} else {
if ($$RT.truthy((() => {
const or__45_555 = $$RT.eq(ns_name_552, "cljs.core");
return ($$RT.truthy(or__45_555) ? (or__45_555) : ($$RT.eq(ns_name_552, "clojure.core")));
})())) {
return "core";
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
return null;
} else {
return null;
}
}
}
}
}
});
builtin_runtime_ns_556;
export { specials_545 as specials, core_fns_546 as core_fns, string_fns_547 as string_fns, set_fns_548 as set_fns, core_macros_549 as core_macros, builtin_ns_550 as builtin_ns, builtin_runtime_ns_556 as builtin_runtime_ns };
//# sourceMappingURL=registry.js.map
