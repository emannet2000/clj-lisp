// ClojureScript core, implemented in JavaScript and linked into compiled programs.
import {
  Atom,
  Char,
  Cons,
  Delay,
  EMPTY_LIST,
  EmptyList,
  EMPTY_MAP,
  EMPTY_SET,
  EMPTY_VECTOR,
  HashMap,
  HashSet,
  Keyword,
  LazySeq,
  PersistentList,
  Reduced,
  Sym,
  JsLit,
  Vector,
  CHUNK,
  char,
  chunkSeq,
  cons,
  equals,
  first,
  hash,
  hashMap,
  hashSet,
  isPlainObject,
  isAssociative,
  isChar,
  isColl,
  isCounted,
  isKeyword,
  isList,
  isMap,
  isSeq,
  isSeqable,
  isSequential,
  isSet,
  isSymbol,
  isVector,
  keyword,
  list,
  meta,
  next,
  prStr as prOne,
  printStr as printOne,
  rest,
  seq,
  symbol,
  toArray,
  vector,
  vectorFrom,
  withMeta,
} from "./data.js";
// Self-import so the self-hosted compiler can pass this module to `new Function`.
import * as runtimeSelf from "./runtime.js";

const NOT_FOUND = Symbol("not-found");

export function truthy(x) {
  return x != null && x !== false;
}

function num(x) {
  if (typeof x !== "number") throw new Error("Expected a number, got " + prOne(x));
  return x;
}

export function invoke(f, ...args) {
  if (typeof f === "function") return f(...args);
  if (f instanceof Keyword) {
    if (args.length < 1) throw new Error("Keyword call needs a collection");
    return args.length === 1 ? get(args[0], f) : get(args[0], f, args[1]);
  }
  if (
    f instanceof Vector ||
    f instanceof HashMap ||
    f instanceof HashSet ||
    typeof f === "string" ||
    Array.isArray(f)
  ) {
    if (args.length < 1) throw new Error("Collection call needs an index or key");
    return args.length === 1 ? get(f, args[0]) : get(f, args[0], args[1]);
  }
  throw new Error("Cannot invoke " + prOne(f));
}

export function add(...xs) {
  let s = 0;
  for (const x of xs) s += num(x);
  return s;
}
export function sub(...xs) {
  if (xs.length === 0) throw new Error("Wrong number of args (0) passed to -");
  if (xs.length === 1) return -num(xs[0]);
  let s = num(xs[0]);
  for (let i = 1; i < xs.length; i++) s -= num(xs[i]);
  return s;
}
export function mul(...xs) {
  let s = 1;
  for (const x of xs) s *= num(x);
  return s;
}
export function div(...xs) {
  if (xs.length === 0) throw new Error("Wrong number of args (0) passed to /");
  if (xs.length === 1) return 1 / num(xs[0]);
  let s = num(xs[0]);
  for (let i = 1; i < xs.length; i++) s /= num(xs[i]);
  return s;
}
export function quot(n, d) {
  return Math.trunc(num(n) / num(d));
}
export function rem(n, d) {
  return num(n) % num(d);
}
export function mod(n, d) {
  const a = num(n);
  const b = num(d);
  return ((a % b) + b) % b;
}
export function inc(n) {
  return num(n) + 1;
}
export function dec(n) {
  return num(n) - 1;
}
export function abs(n) {
  return Math.abs(num(n));
}
export function max(x, ...xs) {
  if (x === undefined) throw new Error("Wrong number of args (0) passed to max");
  let m = num(x);
  for (const v of xs) {
    const n = num(v);
    if (n > m) m = n;
  }
  return m;
}
export function min(x, ...xs) {
  if (x === undefined) throw new Error("Wrong number of args (0) passed to min");
  let m = num(x);
  for (const v of xs) {
    const n = num(v);
    if (n < m) m = n;
  }
  return m;
}

export function eq(...xs) {
  if (xs.length === 0) throw new Error("Wrong number of args (0) passed to =");
  for (let i = 1; i < xs.length; i++) if (!equals(xs[0], xs[i])) return false;
  return true;
}
export function numEq(...xs) {
  if (xs.length === 0) throw new Error("Wrong number of args (0) passed to ==");
  for (let i = 1; i < xs.length; i++) if (num(xs[0]) !== num(xs[i])) return false;
  return true;
}
export function notEq(...xs) {
  if (xs.length === 0) throw new Error("Wrong number of args (0) passed to not=");
  for (let i = 0; i < xs.length; i++) {
    for (let j = i + 1; j < xs.length; j++) if (equals(xs[i], xs[j])) return false;
  }
  return true;
}
function cmpChain(xs, op, name) {
  if (xs.length < 1) throw new Error(`Wrong number of args (${xs.length}) passed to ${name}`);
  if (xs.length === 1) return true;
  for (let i = 0; i < xs.length - 1; i++) {
    if (!op(num(xs[i]), num(xs[i + 1]))) return false;
  }
  return true;
}
export function lt(...xs) {
  return cmpChain(xs, (a, b) => a < b, "<");
}
export function gt(...xs) {
  return cmpChain(xs, (a, b) => a > b, ">");
}
export function lte(...xs) {
  return cmpChain(xs, (a, b) => a <= b, "<=");
}
export function gte(...xs) {
  return cmpChain(xs, (a, b) => a >= b, ">=");
}
export function compare(a, b) {
  if (equals(a, b)) return 0;
  if (typeof a === "number" && typeof b === "number") return a < b ? -1 : 1;
  if (typeof a === "string" && typeof b === "string") return a < b ? -1 : 1;
  if (a instanceof Keyword && b instanceof Keyword) return compare(str(a), str(b));
  if (a instanceof Sym && b instanceof Sym) return compare(str(a), str(b));
  if (a instanceof Char && b instanceof Char) return compare(a.value, b.value);
  if (isSequential(a) && isSequential(b)) {
    let sa = seq(a);
    let sb = seq(b);
    while (sa && sb) {
      const c = compare(first(sa), first(sb));
      if (c !== 0) return c;
      sa = next(sa);
      sb = next(sb);
    }
    if (sa) return 1;
    if (sb) return -1;
    return 0;
  }
  throw new Error("Cannot compare " + prOne(a) + " and " + prOne(b));
}

export function not(x) {
  return !truthy(x);
}
export function isNil(x) {
  return x == null;
}
export function isTrue(x) {
  return x === true;
}
export function isFalse(x) {
  return x === false;
}
export function isSome(x) {
  return x != null;
}
export function toBoolean(x) {
  return truthy(x);
}
export function isBoolean(x) {
  return x === true || x === false;
}
export function isNumber(x) {
  return typeof x === "number";
}
export function isInteger(x) {
  return Number.isInteger(x);
}
export function isFloat(x) {
  return typeof x === "number" && !Number.isInteger(x);
}
export function isString(x) {
  return typeof x === "string";
}
export { isKeyword, isSymbol, isChar };
export function isIdent(x) {
  return isKeyword(x) || isSymbol(x);
}
export function isFn(x) {
  return typeof x === "function";
}
export function isIfn(x) {
  return (
    typeof x === "function" ||
    x instanceof Keyword ||
    x instanceof Vector ||
    x instanceof HashMap ||
    x instanceof HashSet
  );
}
export { isColl, isSeq, isList, isVector, isMap, isSet, isSequential, isAssociative, isCounted, isSeqable };
export function isEmpty(x) {
  if (x == null) return false;
  if (typeof x === "string" || Array.isArray(x)) return x.length === 0;
  if (x instanceof Vector) return x.count === 0;
  if (x instanceof Map || x instanceof Set) return x.size === 0;
  if (isPlainObject(x)) return Object.keys(x).length === 0;
  if (x instanceof HashMap || x instanceof HashSet || x instanceof PersistentList || x instanceof EmptyList) {
    return x.count === 0;
  }
  return seq(x) == null;
}
export function notEmpty(coll) {
  if (coll == null || (coll != null && isEmpty(coll))) return null;
  return coll;
}
export function isZero(n) {
  return num(n) === 0;
}
export function isPos(n) {
  return num(n) > 0;
}
export function isNeg(n) {
  return num(n) < 0;
}
export function isEven(n) {
  return num(n) % 2 === 0;
}
export function isOdd(n) {
  return num(n) % 2 !== 0;
}
export function isRegexp(x) {
  return x instanceof RegExp;
}

export function cljToJs(x) {
  if (x instanceof Keyword || x instanceof Sym) return x.ns ? `${x.ns}/${x.name}` : x.name;
  if (x instanceof Char) return x.value;
  if (x instanceof HashSet) {
    const out = new Set();
    for (const item of x.map.keys) out.add(cljToJs(item));
    return out;
  }
  if (x instanceof HashMap) {
    const out = {};
    for (const k of x.keys) {
      const key = cljToJs(k);
      out[typeof key === "string" || typeof key === "number" ? key : String(key)] = cljToJs(x.get(k));
    }
    return out;
  }
  if (isSequential(x)) return toArray(x).map((item) => cljToJs(item));
  return x;
}

function jsKey(k, keywordize) {
  if (!keywordize || typeof k !== "string") return k;
  const slash = k.indexOf("/");
  if (slash > 0 && slash === k.lastIndexOf("/") && slash < k.length - 1) return keyword(k.slice(0, slash), k.slice(slash + 1));
  return keyword(k);
}

export function jsToClj(x, opts) {
  let keywordize = false;
  if (opts instanceof HashMap) {
    const flag = opts.get(keyword("keywordize-keys"));
    keywordize = flag != null && flag !== false;
  }
  return fromJs(x, keywordize);
}

function fromJs(x, keywordize) {
  if (x instanceof Map) {
    let m = EMPTY_MAP;
    for (const [k, v] of x) m = m.assoc(jsKey(k, keywordize), fromJs(v, keywordize));
    return m;
  }
  if (x instanceof Set) {
    let s = EMPTY_SET;
    for (const item of x) s = s.conj(fromJs(item, keywordize));
    return s;
  }
  if (Array.isArray(x)) return vectorFrom(x.map((item) => fromJs(item, keywordize)));
  if (isPlainObject(x)) {
    let m = EMPTY_MAP;
    for (const k of Object.keys(x)) m = m.assoc(jsKey(k, keywordize), fromJs(x[k], keywordize));
    return m;
  }
  return x;
}

export function exInfo(message, data, cause) {
  const err = new Error(message == null ? "" : String(message));
  err.name = "ExceptionInfo";
  err.exInfo = true;
  err.data = data == null ? null : data;
  if (arguments.length > 2 && cause != null) err.cause = cause;
  return err;
}

export function exData(err) {
  if (err && err.exInfo === true) return err.data == null ? null : err.data;
  return null;
}

function regexCopy(re, global) {
  if (!(re instanceof RegExp)) throw new Error("Expected a regex");
  let flags = re.flags.replace(/g/g, "");
  if (global) flags += "g";
  return new RegExp(re.source, flags);
}

function matchValue(match) {
  return match.length === 1 ? match[0] : vector(...match);
}

export function reFind(re, s) {
  const found = regexCopy(re, false).exec(String(s));
  return found ? matchValue(found) : null;
}

export function reMatches(re, s) {
  const str = String(s);
  const found = regexCopy(re, false).exec(str);
  if (!found || found.index !== 0 || found[0].length !== str.length) return null;
  return matchValue(found);
}

export function reSeq(re, s) {
  const str = String(s);
  const copy = regexCopy(re, true);
  return new LazySeq(() => reSeqStep(copy, str, 0));
}

function reSeqStep(re, str, from) {
  if (from > str.length) return null;
  re.lastIndex = from;
  const found = re.exec(str);
  if (!found) return null;
  const nextFrom = found[0].length === 0 ? found.index + 1 : found.index + found[0].length;
  return new Cons(matchValue(found), new LazySeq(() => reSeqStep(re, str, nextFrom)));
}
export function isInstance(klass, x) {
  if (typeof klass !== "function") return false;
  try {
    return x instanceof klass;
  } catch {
    return false;
  }
}
export function identical(a, b) {
  return a === b;
}
export function distinctPred(...xs) {
  return notEq(...xs);
}
export function anyPred() {
  return true;
}

export { seq, first, rest, next, cons };
export function second(x) {
  return first(next(x));
}
export function third(x) {
  return first(nnext(x));
}
export function ffirst(x) {
  return first(first(x));
}
export function fnext(x) {
  return first(next(x));
}
export function nfirst(x) {
  return next(first(x));
}
export function nnext(x) {
  return next(next(x));
}

export function conj(coll, ...xs) {
  let c = coll;
  for (const x of xs) {
    if (c == null) c = EMPTY_LIST.conj(x);
    else if (typeof c.conj === "function") c = c.conj(x);
    else throw new Error("conj is not supported on " + prOne(c));
  }
  return c;
}

export function count(x) {
  if (x == null) return 0;
  if (typeof x === "string") return [...x].length;
  if (Array.isArray(x)) return x.length;
  if (x instanceof Vector) return x.count;
  if (x instanceof Map || x instanceof Set) return x.size;
  if (isPlainObject(x)) return Object.keys(x).length;
  if (x instanceof HashMap || x instanceof HashSet || x instanceof PersistentList) return x.count;
  if (x instanceof EmptyList) return 0;
  let n = 0;
  for (let s = seq(x); s; s = next(s)) n++;
  return n;
}

export function nth(coll, n, notFound) {
  if (typeof n !== "number") throw new Error("nth index must be a number");
  const hasDefault = arguments.length > 2;
  if (coll instanceof Vector || typeof coll === "string" || Array.isArray(coll)) {
    return hasDefault ? get(coll, n, notFound) : get(coll, n);
  }
  if (n < 0) {
    if (hasDefault) return notFound;
    throw new Error("index out of bounds");
  }
  let s = seq(coll);
  for (let i = 0; i < n && s; i++) s = next(s);
  if (!s) {
    if (hasDefault) return notFound;
    throw new Error("index out of bounds");
  }
  return first(s);
}
export function nthnext(coll, n) {
  let s = seq(coll);
  for (let i = 0; i < n && s; i++) s = next(s);
  return s;
}
export function nthrest(coll, n) {
  const s = nthnext(coll, n);
  return s == null ? EMPTY_LIST : s;
}

export function get(coll, k, notFound) {
  const hasDefault = arguments.length > 2;
  const miss = () => (hasDefault ? notFound : null);
  if (coll == null) return miss();
  if (typeof coll === "string") {
    const chars = [...coll];
    if (typeof k === "number" && k >= 0 && k < chars.length) return new Char(chars[k]);
    return miss();
  }
  if (Array.isArray(coll)) {
    if (typeof k === "number" && k >= 0 && k < coll.length) return coll[k] == null ? null : coll[k];
    return miss();
  }
  if (coll instanceof Vector) {
    if (typeof k === "number" && k >= 0 && k < coll.count) return coll.nth(k);
    return miss();
  }
  if (coll instanceof HashMap || coll instanceof HashSet) {
    if (coll.has(k)) return coll.get(k);
    return miss();
  }
  if (coll instanceof Map) return coll.has(k) ? coll.get(k) ?? null : miss();
  if (coll instanceof Set) return coll.has(k) ? k : miss();
  if (isPlainObject(coll) && Object.prototype.hasOwnProperty.call(coll, k)) {
    return coll[k] == null ? null : coll[k];
  }
  return miss();
}

export function contains(coll, k) {
  if (coll == null) return false;
  if (coll instanceof Vector) return typeof k === "number" && k >= 0 && k < coll.count;
  if (Array.isArray(coll)) return typeof k === "number" && k >= 0 && k < coll.length;
  if (typeof coll === "string") return typeof k === "number" && k >= 0 && k < [...coll].length;
  if (coll instanceof HashMap || coll instanceof HashSet || coll instanceof Map || coll instanceof Set) return coll.has(k);
  if (isPlainObject(coll)) return Object.prototype.hasOwnProperty.call(coll, k);
  return false;
}

export function assoc(coll, ...kvs) {
  if (kvs.length === 0) return coll;
  if (kvs.length % 2 !== 0) throw new Error("assoc requires an even number of key/value forms");
  let c = coll == null ? EMPTY_MAP : coll;
  for (let i = 0; i < kvs.length; i += 2) {
    const k = kvs[i];
    const v = kvs[i + 1];
    if (c instanceof Vector) c = c.assocN(k, v);
    else if (c instanceof HashMap) c = c.assoc(k, v);
    else if (Array.isArray(c)) {
      const copy = c.slice();
      copy[k] = v;
      c = copy;
    } else throw new Error("assoc is not supported on " + prOne(c));
  }
  return c;
}
export function dissoc(map, ...ks) {
  if (map == null) return null;
  let m = map;
  for (const k of ks) m = m.without(k);
  return m;
}
export function disj(set, ...ks) {
  if (set == null) return null;
  let s = set;
  for (const k of ks) s = s.disj(k);
  return s;
}

export function getIn(coll, ks, notFound) {
  const path = toArray(ks);
  const hasDefault = arguments.length > 2;
  let cur = coll;
  for (const k of path) {
    if (cur == null) return hasDefault ? notFound : null;
    const nextVal = get(cur, k, NOT_FOUND);
    if (nextVal === NOT_FOUND) return hasDefault ? notFound : null;
    cur = nextVal;
  }
  return cur;
}
export function assocIn(coll, ks, v) {
  const path = toArray(ks);
  if (path.length === 0) throw new Error("assoc-in requires a path");
  return assocPath(coll, path, 0, v);
}
function assocPath(coll, path, i, v) {
  const k = path[i];
  if (i === path.length - 1) return assoc(coll, k, v);
  const base = coll == null ? EMPTY_MAP : coll;
  const child = get(base, k);
  return assoc(base, k, assocPath(child, path, i + 1, v));
}
export function update(coll, k, f, ...args) {
  return assoc(coll, k, invoke(f, get(coll, k), ...args));
}
export function updateIn(coll, ks, f, ...args) {
  return assocIn(coll, ks, invoke(f, getIn(coll, ks), ...args));
}

export function find(coll, k) {
  if (coll instanceof HashMap) return coll.has(k) ? vector(k, coll.get(k)) : null;
  if (coll instanceof Vector && typeof k === "number" && k >= 0 && k < coll.count) {
    return vector(k, coll.nth(k));
  }
  if (coll instanceof Map && coll.has(k)) return vector(k, coll.get(k) ?? null);
  if (isPlainObject(coll) && Object.prototype.hasOwnProperty.call(coll, k)) {
    return vector(k, coll[k] == null ? null : coll[k]);
  }
  return null;
}
export function keys(m) {
  if (m == null) return null;
  if (m instanceof HashMap) return list(...m.keys);
  return null;
}
export function vals(m) {
  if (m == null) return null;
  if (m instanceof HashMap) return list(...m.keys.map((k) => m.get(k)));
  return null;
}
export function selectKeys(m, ks) {
  let out = EMPTY_MAP;
  if (m == null) return out;
  for (const k of toArray(ks)) if (contains(m, k)) out = out.assoc(k, get(m, k));
  return out;
}
export function merge(...ms) {
  let out = null;
  for (const m of ms) {
    if (m == null) continue;
    if (out == null) out = m;
    else for (const k of m.keys) out = assoc(out, k, m.get(k));
  }
  return out;
}
export function mergeWith(f, ...ms) {
  let out = null;
  for (const m of ms) {
    if (m == null) continue;
    if (out == null) {
      out = m;
      continue;
    }
    for (const k of m.keys) {
      out = contains(out, k) ? assoc(out, k, invoke(f, get(out, k), m.get(k))) : assoc(out, k, m.get(k));
    }
  }
  return out;
}
export function peek(coll) {
  if (coll == null) return null;
  if (typeof coll.peek === "function") return coll.peek();
  throw new Error("peek is not supported on " + prOne(coll));
}
export function pop(coll) {
  if (coll instanceof Vector || coll instanceof PersistentList || coll instanceof EmptyList) return coll.pop();
  throw new Error("pop is not supported on " + prOne(coll));
}
export function subvec(v, start, end) {
  if (!(v instanceof Vector)) throw new Error("subvec expects a vector");
  const stop = end == null ? v.count : end;
  if (start < 0 || stop > v.count || start > stop) throw new Error("index out of bounds");
  let out = EMPTY_VECTOR;
  for (let i = start; i < stop; i++) out = out.conj(v.nth(i));
  return out;
}
export function keyOf(e) {
  return nth(e, 0);
}
export function valOf(e) {
  return nth(e, 1);
}
export { meta, withMeta };
export function varyMeta(obj, f, ...args) {
  return withMeta(obj, invoke(f, meta(obj), ...args));
}

export function take(n, coll) {
  return new LazySeq(() => {
    if (n <= 0) return null;
    const s = seq(coll);
    if (!s) return null;
    return new Cons(first(s), take(n - 1, rest(s)));
  });
}
export function drop(n, coll) {
  return new LazySeq(() => {
    let s = seq(coll);
    let i = 0;
    while (s && i < n) {
      s = next(s);
      i++;
    }
    return s;
  });
}
export function takeWhile(pred, coll) {
  return new LazySeq(() => {
    const s = seq(coll);
    if (!s) return null;
    const item = first(s);
    if (!truthy(invoke(pred, item))) return null;
    return new Cons(item, takeWhile(pred, rest(s)));
  });
}
export function dropWhile(pred, coll) {
  return new LazySeq(() => {
    let s = seq(coll);
    while (s && truthy(invoke(pred, first(s)))) s = next(s);
    return s;
  });
}
export function takeNth(n, coll) {
  if (n <= 0) throw new Error("take-nth step must be positive");
  return new LazySeq(() => {
    const s = seq(coll);
    if (!s) return null;
    return new Cons(first(s), takeNth(n, drop(n, coll)));
  });
}
export function takeLast(n, coll) {
  const arr = toArray(coll);
  return list(...arr.slice(Math.max(0, arr.length - n)));
}
export function dropLast(n, coll) {
  if (coll === undefined) {
    coll = n;
    n = 1;
  }
  const arr = toArray(coll);
  return list(...arr.slice(0, Math.max(0, arr.length - n)));
}
export function splitAt(n, coll) {
  return vector(take(n, coll), drop(n, coll));
}
export function splitWith(pred, coll) {
  return vector(takeWhile(pred, coll), dropWhile(pred, coll));
}

export function map(f, ...colls) {
  if (colls.length === 0) throw new Error("transducers are not supported");
  return new LazySeq(() => mapChunk(f, colls));
}
function mapChunk(f, colls) {
  const curs = colls.map((c) => seq(c));
  if (curs.some((s) => s == null)) return null;
  const chunk = [];
  for (let i = 0; i < CHUNK; i++) {
    if (curs.some((s) => s == null)) break;
    chunk.push(invoke(f, ...curs.map((s) => first(s))));
    for (let j = 0; j < curs.length; j++) curs[j] = next(curs[j]);
  }
  return chunkSeq(chunk, () => mapChunk(f, curs));
}
export function mapIndexed(f, coll) {
  return new LazySeq(() => mapIndexedStep(f, coll, 0));
}
function mapIndexedStep(f, coll, i) {
  const s = seq(coll);
  if (!s) return null;
  return new Cons(invoke(f, i, first(s)), new LazySeq(() => mapIndexedStep(f, rest(s), i + 1)));
}
export function filter(pred, coll) {
  if (coll === undefined) throw new Error("transducers are not supported");
  return new LazySeq(() => filterChunk(pred, coll));
}
function filterChunk(pred, coll) {
  let s = seq(coll);
  const chunk = [];
  while (s && chunk.length < CHUNK) {
    const item = first(s);
    s = next(s);
    if (truthy(invoke(pred, item))) chunk.push(item);
  }
  if (chunk.length === 0) return null;
  const restColl = s;
  return chunkSeq(chunk, () => filterChunk(pred, restColl));
}
export function remove(pred, coll) {
  return filter((x) => !truthy(invoke(pred, x)), coll);
}
export function keep(f, coll) {
  return new LazySeq(() => keepStep(f, coll));
}
function keepStep(f, coll) {
  let s = seq(coll);
  while (s) {
    const v = invoke(f, first(s));
    if (v != null) return new Cons(v, new LazySeq(() => keepStep(f, rest(s))));
    s = next(s);
  }
  return null;
}
export function keepIndexed(f, coll) {
  return new LazySeq(() => keepIndexedStep(f, coll, 0));
}
function keepIndexedStep(f, coll, i) {
  let s = seq(coll);
  while (s) {
    const v = invoke(f, i, first(s));
    if (v != null) return new Cons(v, new LazySeq(() => keepIndexedStep(f, rest(s), i + 1)));
    s = next(s);
    i++;
  }
  return null;
}
export function concat(...colls) {
  return new LazySeq(() => concatStep(colls, 0));
}
function concatStep(colls, i) {
  while (i < colls.length) {
    const s = seq(colls[i]);
    if (s) {
      return new Cons(first(s), new LazySeq(() => concatStep([rest(s), ...colls.slice(i + 1)], 0)));
    }
    i++;
  }
  return null;
}
export function mapcat(f, ...colls) {
  if (colls.length === 0) throw new Error("transducers are not supported");
  return new LazySeq(() => mapcatStep(seq(map(f, ...colls))));
}
function mapcatStep(mapped) {
  let s = mapped;
  while (s) {
    const inner = seq(first(s));
    if (inner) return seq(concat(inner, new LazySeq(() => mapcatStep(next(s)))));
    s = next(s);
  }
  return null;
}
export function apply(f, ...args) {
  if (args.length === 0) throw new Error("apply needs a final sequence");
  const tail = args.pop();
  const spread = toArray(tail);
  return invoke(f, ...args, ...spread);
}

export function reduce(f, init, coll) {
  if (arguments.length < 2) throw new Error("Wrong number of args passed to reduce");
  if (coll === undefined) {
    const s = seq(init);
    if (!s) throw new Error("Reduce of empty collection with no initial value");
    return reduce(f, first(s), rest(s));
  }
  let acc = init;
  for (let s = seq(coll); s; s = next(s)) {
    acc = invoke(f, acc, first(s));
    if (acc instanceof Reduced) return acc.value;
  }
  return acc;
}
export function reduceKv(f, init, coll) {
  if (coll instanceof HashMap) {
    let acc = init;
    for (const k of coll.keys) {
      acc = invoke(f, acc, k, coll.get(k));
      if (acc instanceof Reduced) return acc.value;
    }
    return acc;
  }
  if (coll instanceof Vector) {
    let acc = init;
    for (let i = 0; i < coll.count; i++) {
      acc = invoke(f, acc, i, coll.nth(i));
      if (acc instanceof Reduced) return acc.value;
    }
    return acc;
  }
  throw new Error("reduce-kv expects a vector or map");
}
export function reduced(x) {
  return new Reduced(x);
}
export function isReduced(x) {
  return x instanceof Reduced;
}
export function reductions(f, init, coll) {
  if (coll === undefined) {
    const s = seq(init);
    if (!s) return EMPTY_LIST;
    return reductions(f, first(s), rest(s));
  }
  return new LazySeq(() => new Cons(init, reductionTail(f, init, coll)));
}
function reductionTail(f, acc, coll) {
  const s = seq(coll);
  if (!s) return null;
  const nextAcc = invoke(f, acc, first(s));
  return new Cons(nextAcc, new LazySeq(() => reductionTail(f, nextAcc, rest(s))));
}

export function range(start, end, step) {
  if (start === undefined) return range(0, Infinity, 1);
  if (end === undefined) return range(0, start, 1);
  if (step === undefined) step = 1;
  return new LazySeq(() => rangeChunk(start, end, step));
}
function rangeChunk(start, end, step) {
  if (step === 0) {
    const chunk = new Array(CHUNK);
    chunk.fill(start);
    return chunkSeq(chunk, () => rangeChunk(start, end, 0));
  }
  const chunk = [];
  let n = start;
  for (let i = 0; i < CHUNK; i++) {
    if (step > 0 ? n >= end : n <= end) break;
    chunk.push(n);
    n += step;
  }
  if (chunk.length === 0) return null;
  const nextStart = n;
  return chunkSeq(chunk, () => rangeChunk(nextStart, end, step));
}
export function repeat(n, x) {
  if (x === undefined) {
    const value = n;
    return new LazySeq(() => new Cons(value, repeat(value)));
  }
  return new LazySeq(() => (n <= 0 ? null : new Cons(x, repeat(n - 1, x))));
}
export function repeatedly(n, f) {
  if (f === undefined) {
    f = n;
    return new LazySeq(() => new Cons(invoke(f), repeatedly(f)));
  }
  return new LazySeq(() => (n <= 0 ? null : new Cons(invoke(f), repeatedly(n - 1, f))));
}
export function iterate(f, x) {
  return new LazySeq(() => new Cons(x, iterate(f, invoke(f, x))));
}
export function cycle(coll) {
  return new LazySeq(() => {
    if (seq(coll) == null) return null;
    return seq(concat(coll, cycle(coll)));
  });
}
export function interpose(sep, coll) {
  return new LazySeq(() => {
    const s = seq(coll);
    if (!s) return null;
    const n = next(s);
    if (!n) return new Cons(first(s), null);
    return new Cons(first(s), new Cons(sep, interpose(sep, n)));
  });
}
export function interleave(...colls) {
  if (colls.length === 0) return EMPTY_LIST;
  return new LazySeq(() => {
    const seqs = colls.map((c) => seq(c));
    if (seqs.some((s) => s == null)) return null;
    let chain = interleave(...seqs.map((s) => rest(s)));
    for (let i = seqs.length - 1; i >= 0; i--) chain = new Cons(first(seqs[i]), chain);
    return chain;
  });
}
export function reverse(coll) {
  let lst = EMPTY_LIST;
  for (let s = seq(coll); s; s = next(s)) lst = lst.conj(first(s));
  return lst;
}
export function distinct(coll) {
  return new LazySeq(() => distinctStep(coll, EMPTY_SET));
}
function distinctStep(coll, seen) {
  let s = seq(coll);
  while (s) {
    const item = first(s);
    if (!seen.has(item)) return new Cons(item, new LazySeq(() => distinctStep(rest(s), seen.conj(item))));
    s = next(s);
  }
  return null;
}
export function dedupe(coll) {
  return new LazySeq(() => {
    const s = seq(coll);
    if (!s) return null;
    return dedupeFrom(first(s), next(s));
  });
}
function dedupeFrom(prev, s) {
  let cur = s;
  while (cur && equals(first(cur), prev)) cur = next(cur);
  if (!cur) return new Cons(prev, null);
  return new Cons(prev, new LazySeq(() => dedupeFrom(first(cur), next(cur))));
}
export function partition(n, step, pad, coll) {
  if (step === undefined) return partition(n, n, null, undefined);
  if (coll === undefined && pad !== undefined && !isSeqable(pad) && false) {
    /* keep arity explicit below */
  }
  if (arguments.length === 2) return partitionN(n, n, null, step, false);
  if (arguments.length === 3) return partitionN(n, step, null, pad, false);
  return partitionN(n, step, pad, coll, false);
}
export function partitionAll(n, step, coll) {
  if (coll === undefined) return partitionN(n, n, null, step, true);
  return partitionN(n, step, null, coll, true);
}
function partitionN(n, step, pad, coll, all) {
  if (n <= 0 || step <= 0) throw new Error("partition length and step must be positive");
  return new LazySeq(() => partitionStep(n, step, pad, coll, all));
}
function partitionStep(n, step, pad, coll, all) {
  const s = seq(coll);
  if (!s) return null;
  const group = [];
  let cur = s;
  for (let i = 0; i < n; i++) {
    if (!cur) {
      if (all && group.length) return new Cons(vector(...group), null);
      if (pad != null) {
        let extra = seq(pad);
        while (group.length < n && extra) {
          group.push(first(extra));
          extra = next(extra);
        }
        if (group.length === n) return new Cons(vector(...group), null);
      }
      return null;
    }
    group.push(first(cur));
    cur = next(cur);
  }
  let advanced = s;
  for (let i = 0; i < step && advanced; i++) advanced = next(advanced);
  const restColl = advanced == null ? EMPTY_LIST : advanced;
  return new Cons(vector(...group), new LazySeq(() => partitionStep(n, step, pad, restColl, all)));
}
export function partitionBy(f, coll) {
  return new LazySeq(() => {
    const s = seq(coll);
    if (!s) return null;
    const v = invoke(f, first(s));
    const group = [first(s)];
    let cur = next(s);
    while (cur && equals(invoke(f, first(cur)), v)) {
      group.push(first(cur));
      cur = next(cur);
    }
    return new Cons(list(...group), partitionBy(f, cur == null ? EMPTY_LIST : cur));
  });
}
export function flatten(x) {
  return new LazySeq(() => flattenStep(seq(x)));
}
function flattenStep(s) {
  while (s) {
    const h = first(s);
    if (isSequential(h)) return flattenStep(seq(concat(h, rest(s))));
    return new Cons(h, new LazySeq(() => flattenStep(next(s))));
  }
  return null;
}
export function last(coll) {
  let s = seq(coll);
  if (!s) return null;
  let item = first(s);
  for (s = next(s); s; s = next(s)) item = first(s);
  return item;
}
export function butlast(coll) {
  const arr = toArray(coll);
  if (arr.length === 0) return null;
  arr.pop();
  return list(...arr);
}
export function replace(smap, coll) {
  if (coll === undefined) return (c) => replace(smap, c);
  return map((item) => (contains(smap, item) ? get(smap, item) : item), coll);
}
export function groupBy(f, coll) {
  let m = EMPTY_MAP;
  for (let s = seq(coll); s; s = next(s)) {
    const item = first(s);
    const k = invoke(f, item);
    m = m.assoc(k, conj(get(m, k, EMPTY_VECTOR), item));
  }
  return m;
}
export function frequencies(coll) {
  let m = EMPTY_MAP;
  for (let s = seq(coll); s; s = next(s)) {
    const item = first(s);
    m = m.assoc(item, (contains(m, item) ? m.get(item) : 0) + 1);
  }
  return m;
}
export function sort(cmp, coll) {
  if (coll === undefined) {
    coll = cmp;
    cmp = compare;
  }
  const arr = toArray(coll);
  arr.sort((a, b) => invoke(cmp, a, b));
  return vectorFrom(arr);
}
export function sortBy(keyfn, cmp, coll) {
  if (coll === undefined) {
    coll = cmp;
    cmp = compare;
  }
  const arr = toArray(coll);
  arr.sort((a, b) => invoke(cmp, invoke(keyfn, a), invoke(keyfn, b)));
  return vectorFrom(arr);
}

export function vec(coll) {
  if (coll instanceof Vector) return coll;
  return vectorFrom(toArray(coll == null ? [] : coll));
}
export function set(coll) {
  let s = EMPTY_SET;
  if (coll != null) for (const item of toArray(coll)) s = s.conj(item);
  return s;
}
export { list, vector, hashMap, hashSet };
export function listStar(...args) {
  if (args.length === 0) throw new Error("list* needs at least one argument");
  const tail = args.pop();
  return list(...args, ...toArray(tail));
}
export function into(to, from) {
  if (to == null) return reduce(conj, EMPTY_LIST, from);
  return reduce(conj, to, from);
}
export function empty(coll) {
  if (coll == null) return null;
  if (coll instanceof Vector || Array.isArray(coll)) return EMPTY_VECTOR;
  if (coll instanceof HashMap) return EMPTY_MAP;
  if (coll instanceof HashSet) return EMPTY_SET;
  if (isSequential(coll)) return EMPTY_LIST;
  if (typeof coll === "string") return "";
  return null;
}
export function zipmap(ks, vs) {
  let m = EMPTY_MAP;
  let a = seq(ks);
  let b = seq(vs);
  while (a && b) {
    m = m.assoc(first(a), first(b));
    a = next(a);
    b = next(b);
  }
  return m;
}

export function identity(x) {
  return x;
}
export function constantly(x) {
  return () => x;
}
export function comp(...fs) {
  if (fs.length === 0) return identity;
  return (...args) => {
    let ret = invoke(fs[fs.length - 1], ...args);
    for (let i = fs.length - 2; i >= 0; i--) ret = invoke(fs[i], ret);
    return ret;
  };
}
export function partial(f, ...args) {
  return (...more) => invoke(f, ...args, ...more);
}
export function complement(f) {
  return (...args) => !truthy(invoke(f, ...args));
}
export function juxt(...fs) {
  return (...args) => vector(...fs.map((f) => invoke(f, ...args)));
}
export function fnil(f, ...defaults) {
  return (...args) => invoke(f, ...args.map((a, i) => (a == null && i < defaults.length ? defaults[i] : a)));
}
export function everyPred(...ps) {
  return (...args) => {
    for (const p of ps) if (!truthy(invoke(p, ...args))) return false;
    return true;
  };
}
export function someFn(...ps) {
  return (...args) => {
    for (const p of ps) {
      const v = invoke(p, ...args);
      if (truthy(v)) return v;
    }
    return null;
  };
}
export function memoize(f) {
  let cache = EMPTY_MAP;
  return (...args) => {
    const key = vector(...args);
    if (cache.has(key)) return cache.get(key);
    const value = invoke(f, ...args);
    cache = cache.assoc(key, value);
    return value;
  };
}
export function trampoline(f, ...args) {
  let ret = invoke(f, ...args);
  while (typeof ret === "function") ret = ret();
  return ret;
}
export function every(pred, coll) {
  for (let s = seq(coll); s; s = next(s)) if (!truthy(invoke(pred, first(s)))) return false;
  return true;
}
export function notEvery(pred, coll) {
  return !every(pred, coll);
}
export function some(pred, coll) {
  for (let s = seq(coll); s; s = next(s)) {
    const v = invoke(pred, first(s));
    if (truthy(v)) return v;
  }
  return null;
}
export function notAny(pred, coll) {
  return some(pred, coll) == null;
}

export function atom(state) {
  return new Atom(state);
}
function notify(a, before, after) {
  for (const [key, fn] of a.watches) invoke(fn, key, a, before, after);
}
export function deref(x) {
  if (x instanceof Atom) return x.state;
  if (x instanceof Delay) return force(x);
  throw new Error("Cannot deref " + prOne(x));
}
export function reset(a, value) {
  const before = a.state;
  a.state = value;
  notify(a, before, value);
  return value;
}
export function swap(a, f, ...args) {
  const before = a.state;
  const after = invoke(f, before, ...args);
  a.state = after;
  notify(a, before, after);
  return after;
}
export function compareAndSet(a, oldVal, newVal) {
  if (!equals(a.state, oldVal)) return false;
  const before = a.state;
  a.state = newVal;
  notify(a, before, newVal);
  return true;
}
export function addWatch(a, key, fn) {
  a.watches.set(key, fn);
  return a;
}
export function removeWatch(a, key) {
  a.watches.delete(key);
  return a;
}
export function delayStar(fn) {
  return new Delay(fn);
}
export function force(x) {
  if (!(x instanceof Delay)) return x;
  if (!x.realized) {
    x.value = invoke(x.fn);
    x.fn = null;
    x.realized = true;
  }
  return x.value;
}
export function isDelay(x) {
  return x instanceof Delay;
}
export function isRealized(x) {
  if (x instanceof Delay || x instanceof LazySeq) return x.realized;
  return true;
}
export function lazySeq(thunk) {
  return new LazySeq(() => thunk());
}

export function str(...xs) {
  let s = "";
  for (const x of xs) {
    if (x == null) continue;
    if (typeof x === "string") s += x;
    else if (x instanceof Char) s += x.value;
    else s += printOne(x);
  }
  return s;
}
export function name_(x) {
  if (x instanceof Keyword || x instanceof Sym) return x.name;
  if (typeof x === "string") return x;
  throw new Error("name expects a string, symbol, or keyword");
}
export function namespace_(x) {
  if (x instanceof Keyword || x instanceof Sym) return x.ns;
  throw new Error("namespace expects a symbol or keyword");
}
export function subs(s, start, end) {
  return end == null ? String(s).slice(start) : String(s).slice(start, end);
}
export function prStr(...xs) {
  return xs.map((x) => prOne(x)).join(" ");
}
export function printlnStr(...xs) {
  return xs.map((x) => printOne(x)).join(" ") + "\n";
}
export function prn(...xs) {
  console.log(xs.map((x) => prOne(x)).join(" "));
  return null;
}
export function println(...xs) {
  console.log(xs.map((x) => printOne(x)).join(" "));
  return null;
}
export function print(...xs) {
  const text = xs.map((x) => printOne(x)).join(" ");
  if (typeof process !== "undefined" && process.stdout) process.stdout.write(text);
  else console.log(text);
  return null;
}
export { hash, keyword, symbol, char };
let gensymId = 0;
export function gensym(prefix) {
  if (prefix == null) prefix = "G__";
  if (prefix instanceof Sym || prefix instanceof Keyword) prefix = prefix.name;
  return symbol(String(prefix) + ++gensymId);
}

export function doall(n, coll) {
  if (coll === undefined) {
    coll = n;
    n = Infinity;
  }
  let s = seq(coll);
  let i = 0;
  while (s && i < n) {
    s = next(s);
    i++;
  }
  return coll == null ? EMPTY_LIST : coll;
}
export function dorun(n, coll) {
  doall(n, coll);
  return null;
}

export function rand(n) {
  return n == null ? Math.random() : Math.random() * num(n);
}
export function randInt(n) {
  return Math.floor(Math.random() * num(n));
}
export function bitAnd(...xs) {
  let r = -1;
  for (const x of xs) r &= x;
  return r | 0;
}
export function bitOr(...xs) {
  let r = 0;
  for (const x of xs) r |= x;
  return r | 0;
}
export function bitXor(...xs) {
  let r = 0;
  for (const x of xs) r ^= x;
  return r | 0;
}
export function bitNot(x) {
  return ~x | 0;
}
export function bitShiftLeft(x, n) {
  return (x << n) | 0;
}
export function bitShiftRight(x, n) {
  return (x >> n) | 0;
}
export function aget(a, ...idxs) {
  let x = a;
  for (const i of idxs) {
    if (x == null) return null;
    x = x[i];
  }
  return x == null ? null : x;
}
export function aset(a, ...rest) {
  const val = rest.pop();
  let x = a;
  for (let i = 0; i < rest.length - 1; i++) x = x[rest[i]];
  x[rest[rest.length - 1]] = val;
  return val;
}
export function alength(a) {
  return a.length;
}
export function aclone(a) {
  return Array.isArray(a) ? a.slice() : Array.from(a);
}
export function makeArray(size) {
  return new Array(size).fill(null);
}

const stringJoin = (sep, coll) => {
  if (coll === undefined) return toArray(sep).map((x) => str(x)).join("");
  return toArray(coll).map((x) => (x == null ? "" : str(x))).join(String(sep));
};
const stringSplit = (s, re, limit) => {
  if (s == null) return vector();
  const parts = limit == null ? String(s).split(re) : String(s).split(re, limit);
  return vector(...parts);
};
const stringBlank = (s) => s == null || String(s).trim() === "";
const stringReplace = (s, match, replacement) => {
  const text = String(s);
  if (match instanceof RegExp) {
    const flags = match.flags.includes("g") ? match.flags : match.flags + "g";
    return text.replace(new RegExp(match.source, flags), replacement);
  }
  return text.split(String(match)).join(String(replacement));
};
const indexOf = (s, sub, from) => {
  const i = from == null ? String(s).indexOf(String(sub)) : String(s).indexOf(String(sub), from);
  return i < 0 ? null : i;
};
const lastIndexOf = (s, sub, from) => {
  const i = from == null ? String(s).lastIndexOf(String(sub)) : String(s).lastIndexOf(String(sub), from);
  return i < 0 ? null : i;
};

export const clojure_string = {
  join: stringJoin,
  split: stringSplit,
  blank: stringBlank,
  upperCase: (s) => String(s).toUpperCase(),
  lowerCase: (s) => String(s).toLowerCase(),
  trim: (s) => String(s).trim(),
  triml: (s) => String(s).trimStart(),
  trimr: (s) => String(s).trimEnd(),
  includes: (s, sub) => String(s).includes(String(sub)),
  startsWith: (s, sub) => String(s).startsWith(String(sub)),
  endsWith: (s, sub) => String(s).endsWith(String(sub)),
  replace: stringReplace,
  indexOf,
  lastIndexOf,
  reverse: (s) => [...String(s)].reverse().join(""),
  capitalize: (s) => {
    const text = String(s);
    return text ? text.charAt(0).toUpperCase() + text.slice(1).toLowerCase() : text;
  },
};

export const clojure_set = {
  union: (...sets) => {
    let s = EMPTY_SET;
    for (const item of sets) if (item != null) for (const x of toArray(item)) s = s.conj(x);
    return s;
  },
  intersection: (firstSet, ...restSets) => {
    if (firstSet == null) return EMPTY_SET;
    let s = EMPTY_SET;
    for (const item of toArray(firstSet)) {
      if (restSets.every((other) => contains(other, item))) s = s.conj(item);
    }
    return s;
  },
  difference: (firstSet, ...restSets) => {
    if (firstSet == null) return EMPTY_SET;
    let s = EMPTY_SET;
    for (const item of toArray(firstSet)) {
      if (restSets.every((other) => !contains(other, item))) s = s.conj(item);
    }
    return s;
  },
  isSubset: (a, b) => {
    if (a == null) return true;
    for (const item of toArray(a)) if (!contains(b, item)) return false;
    return true;
  },
  isSuperset: (a, b) => clojure_set.isSubset(b, a),
  select: (pred, s) => {
    let out = EMPTY_SET;
    for (const item of toArray(s)) if (truthy(invoke(pred, item))) out = out.conj(item);
    return out;
  },
  renameKeys: (map, kmap) => {
    let out = EMPTY_MAP;
    if (map == null) return null;
    for (const k of map.keys) {
      const nk = contains(kmap, k) ? get(kmap, k) : k;
      out = out.assoc(nk, map.get(k));
    }
    return out;
  },
  mapInvert: (map) => {
    let out = EMPTY_MAP;
    if (map == null) return null;
    for (const k of map.keys) out = out.assoc(map.get(k), k);
    return out;
  },
  project: (xrel, ks) => {
    let out = EMPTY_SET;
    for (const row of toArray(xrel)) out = out.conj(selectKeys(row, ks));
    return out;
  },
};

export function jsLit(form) {
  return new JsLit(form);
}

export function runtimeNamespace() {
  return runtimeSelf;
}

