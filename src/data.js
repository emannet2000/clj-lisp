// Immutable Clojure-style values: keywords, symbols, lists, vectors,
// hash maps, hash sets, and lazy sequences. Equality is by value.
// Vectors are a 32-wide persistent trie. Sequences from vectors, and the
// chunked sequences built on top of them, realize 32 elements at a time.

const keywordTable = new Map();
const symbolTable = new Map();

export class Keyword {
  constructor(ns, name) {
    this.ns = ns;
    this.name = name;
    this.meta = null;
  }
  toString() {
    return prStr(this);
  }
}

export class Sym {
  constructor(ns, name) {
    this.ns = ns;
    this.name = name;
    this.meta = null;
  }
  toString() {
    return prStr(this);
  }
}

export class Char {
  constructor(value) {
    this.value = value;
  }
  toString() {
    return prStr(this);
  }
}

export class EmptyList {
  constructor() {
    this.count = 0;
    this.meta = null;
  }
  conj(x) {
    return new PersistentList(x, this, 1);
  }
  peek() {
    return null;
  }
  pop() {
    throw new Error("Can't pop empty list");
  }
}

export class PersistentList {
  constructor(head, tail, count, meta = null) {
    this.head = head;
    this.tail = tail;
    this.count = count;
    this.meta = meta;
  }
  conj(x) {
    return new PersistentList(x, this, this.count + 1, null);
  }
  peek() {
    return this.head;
  }
  pop() {
    return this.tail;
  }
  rest() {
    return this.tail;
  }
}

export class Cons {
  constructor(head, tail, meta = null) {
    this.head = head;
    this.tail = tail;
    this.meta = meta;
  }
  conj(x) {
    return new Cons(x, this);
  }
  peek() {
    return this.head;
  }
  rest() {
    return this.tail == null ? EMPTY_LIST : this.tail;
  }
}

export class LazySeq {
  constructor(fn, meta = null) {
    this.fn = fn;
    this.realized = false;
    this.value = null;
    this.meta = meta;
  }
  sval() {
    if (!this.realized) {
      let x = this.fn();
      this.fn = null;
      while (x instanceof LazySeq) x = x.sval();
      this.value = x;
      this.realized = true;
    }
    return this.value;
  }
}

export class IndexedSeq {
  constructor(items, index, meta = null) {
    this.items = items;
    this.index = index;
    this.meta = meta;
  }
  get head() {
    return this.items[this.index];
  }
  rest() {
    return this.index + 1 < this.items.length
      ? new IndexedSeq(this.items, this.index + 1)
      : EMPTY_LIST;
  }
}

// One chunk, realized once and shared by every index in that chunk.
export const CHUNK = 32;
const BITS = 5;
const WIDTH = 1 << BITS;
const MASK = WIDTH - 1;

export class ChunkMore {
  constructor(fn) {
    this.fn = fn;
    this.realized = false;
    this.value = null;
  }
  call() {
    if (!this.realized) {
      this.value = this.fn();
      this.fn = null;
      this.realized = true;
    }
    return this.value;
  }
}

export class ChunkedSeq {
  constructor(chunk, index, more, meta = null) {
    this.chunk = chunk;
    this.index = index;
    this.more = more;
    this.meta = meta;
  }
  get head() {
    return this.chunk[this.index];
  }
  rest() {
    if (this.index + 1 < this.chunk.length) return new ChunkedSeq(this.chunk, this.index + 1, this.more);
    if (!this.more) return EMPTY_LIST;
    const n = this.more.call();
    return n == null ? EMPTY_LIST : n;
  }
}

export function chunkSeq(items, moreFn) {
  if (!items || items.length === 0) return moreFn ? moreFn() : null;
  return new ChunkedSeq(items, 0, moreFn ? new ChunkMore(moreFn) : null);
}

function tailoff(count) {
  if (count < WIDTH) return 0;
  return ((count - 1) >>> BITS) << BITS;
}

function newPath(level, node) {
  if (level === 0) return node;
  return [newPath(level - BITS, node)];
}

function pushTail(count, level, parent, tailNode) {
  const subidx = ((count - 1) >>> level) & MASK;
  const ret = parent.slice();
  const child = parent[subidx];
  const nodeToInsert =
    level === BITS ? tailNode : child != null ? pushTail(count, level - BITS, child, tailNode) : newPath(level - BITS, tailNode);
  ret[subidx] = nodeToInsert;
  return ret;
}

function popTail(count, level, node) {
  const subidx = ((count - 2) >>> level) & MASK;
  if (level > BITS) {
    const child = popTail(count, level - BITS, node[subidx]);
    if (child == null && subidx === 0) return null;
    const ret = node.slice();
    ret[subidx] = child;
    return ret;
  }
  if (subidx === 0) return null;
  const ret = node.slice();
  ret[subidx] = null;
  return ret;
}

function doAssoc(level, node, i, val) {
  const ret = node.slice();
  if (level === 0) {
    ret[i & MASK] = val;
  } else {
    const subidx = (i >>> level) & MASK;
    ret[subidx] = doAssoc(level - BITS, node[subidx], i, val);
  }
  return ret;
}

export class Vector {
  constructor(count, shift, root, tail, meta = null) {
    this.count = count;
    this.shift = shift;
    this.root = root;
    this.tail = tail;
    this.meta = meta;
  }
  arrayFor(i) {
    if (i >= tailoff(this.count)) return this.tail;
    let node = this.root;
    for (let level = this.shift; level > 0; level -= BITS) node = node[(i >>> level) & MASK];
    return node;
  }
  nth(i, notFound) {
    if (typeof i !== "number" || !Number.isInteger(i) || i < 0 || i >= this.count) {
      if (arguments.length > 1) return notFound;
      return null;
    }
    return this.arrayFor(i)[i & MASK];
  }
  conj(x) {
    if (this.count - tailoff(this.count) < WIDTH) {
      const tail = this.tail.slice();
      tail.push(x);
      return new Vector(this.count + 1, this.shift, this.root, tail);
    }
    // The full tail becomes a leaf. It is not copied: nothing mutates it later.
    const tailNode = this.tail;
    let root;
    let shift = this.shift;
    if (this.count >>> BITS > 2 ** this.shift) {
      root = [this.root, newPath(this.shift, tailNode)];
      shift += BITS;
    } else {
      root = pushTail(this.count, this.shift, this.root, tailNode);
    }
    return new Vector(this.count + 1, shift, root, [x]);
  }
  assocN(i, v) {
    if (typeof i !== "number" || !Number.isInteger(i) || i < 0) {
      throw new Error("Vector index out of bounds: " + i);
    }
    if (i === this.count) return this.conj(v);
    if (i > this.count) throw new Error("Vector index out of bounds: " + i);
    if (i >= tailoff(this.count)) {
      const tail = this.tail.slice();
      tail[i & MASK] = v;
      return new Vector(this.count, this.shift, this.root, tail);
    }
    return new Vector(this.count, this.shift, doAssoc(this.shift, this.root, i, v), this.tail);
  }
  peek() {
    return this.count === 0 ? null : this.nth(this.count - 1);
  }
  pop() {
    if (this.count === 0) throw new Error("Can't pop empty vector");
    if (this.count === 1) return EMPTY_VECTOR;
    if (this.count - tailoff(this.count) > 1) {
      return new Vector(this.count - 1, this.shift, this.root, this.tail.slice(0, -1));
    }
    const tail = this.arrayFor(this.count - 2);
    let root = popTail(this.count, this.shift, this.root);
    let shift = this.shift;
    if (root == null) root = [];
    if (shift > BITS && root[1] == null) {
      root = root[0];
      shift -= BITS;
    }
    return new Vector(this.count - 1, shift, root, tail);
  }
}

export class HashMap {
  constructor(buckets, count, keys, meta = null) {
    this.buckets = buckets;
    this.count = count;
    this.keys = keys;
    this.meta = meta;
    this._hash = null;
  }
  _idx(k) {
    return hash(k) & (this.buckets.length - 1);
  }
  has(k) {
    const b = this.buckets[this._idx(k)];
    if (!b) return false;
    for (const pair of b) if (equals(pair[0], k)) return true;
    return false;
  }
  get(k, notFound) {
    const b = this.buckets[this._idx(k)];
    if (b) {
      for (const pair of b) if (equals(pair[0], k)) return pair[1];
    }
    return arguments.length > 1 ? notFound : null;
  }
  assoc(k, v) {
    const idx = this._idx(k);
    const old = this.buckets[idx] || [];
    let found = false;
    const bucket = [];
    for (const pair of old) {
      if (!found && equals(pair[0], k)) {
        bucket.push([k, v]);
        found = true;
      } else {
        bucket.push(pair);
      }
    }
    let keys = this.keys;
    let count = this.count;
    if (!found) {
      bucket.push([k, v]);
      keys = keys.concat([k]);
      count++;
    }
    const buckets = this.buckets.slice();
    buckets[idx] = bucket;
    let next = new HashMap(buckets, count, keys);
    if (count > buckets.length * 0.75 && buckets.length < 65536) {
      next = rehash(next, buckets.length * 2);
    }
    return next;
  }
  without(k) {
    if (!this.has(k)) return this;
    const idx = this._idx(k);
    const bucket = (this.buckets[idx] || []).filter((pair) => !equals(pair[0], k));
    const buckets = this.buckets.slice();
    buckets[idx] = bucket.length ? bucket : null;
    const keys = this.keys.filter((key) => !equals(key, k));
    return new HashMap(buckets, this.count - 1, keys);
  }
  conj(entry) {
    const s = seq(entry);
    if (!s) throw new Error("conj on a map expects a map entry");
    const k = s.head;
    const n = seq(s.rest());
    const v = n ? n.head : null;
    return this.assoc(k, v);
  }
  entries() {
    const out = [];
    for (const k of this.keys) out.push([k, this.get(k)]);
    return out;
  }
}

export class HashSet {
  constructor(map, meta = null) {
    this.map = map;
    this.meta = meta;
  }
  get count() {
    return this.map.count;
  }
  has(k) {
    return this.map.has(k);
  }
  get(k, notFound) {
    if (this.map.has(k)) return this.map.get(k);
    return arguments.length > 1 ? notFound : null;
  }
  conj(x) {
    if (this.map.has(x)) return this;
    return new HashSet(this.map.assoc(x, x));
  }
  disj(x) {
    if (!this.map.has(x)) return this;
    return new HashSet(this.map.without(x));
  }
}

export class Atom {
  constructor(state) {
    this.state = state;
    this.watches = new Map();
  }
}

export class Delay {
  constructor(fn) {
    this.fn = fn;
    this.realized = false;
    this.value = null;
  }
}

export class Reduced {
  constructor(value) {
    this.value = value;
  }
}

export class JsLit {
  constructor(form) {
    this.form = form;
  }
}

export const EMPTY_LIST = new EmptyList();
export const EMPTY_VECTOR = new Vector(0, BITS, [], [], null);
export const EMPTY_MAP = new HashMap(new Array(8).fill(null), 0, []);
export const EMPTY_SET = new HashSet(EMPTY_MAP);

function rehash(map, size) {
  let next = new HashMap(new Array(size).fill(null), 0, []);
  for (const k of map.keys) next = next.assoc(k, map.get(k));
  return next;
}

export function keyword(ns, name) {
  if (arguments.length === 1) {
    name = ns;
    ns = null;
  }
  if (name == null) throw new Error("keyword name is required");
  const key = (ns ? ns + "/" : "") + name;
  let kw = keywordTable.get(key);
  if (!kw) {
    kw = new Keyword(ns, name);
    keywordTable.set(key, kw);
  }
  return kw;
}

export function symbol(ns, name) {
  if (arguments.length === 1) {
    name = ns;
    ns = null;
  }
  if (name == null) throw new Error("symbol name is required");
  const key = (ns ? ns + "/" : "") + name;
  let s = symbolTable.get(key);
  if (!s) {
    s = new Sym(ns, name);
    symbolTable.set(key, s);
  }
  return s;
}

export function char(s) {
  const str = String(s);
  return new Char(str.length ? [...str][0] : "");
}

export function vectorFrom(items) {
  let v = EMPTY_VECTOR;
  for (let i = 0; i < items.length; i++) v = v.conj(items[i]);
  return v;
}

export function vector(...items) {
  return vectorFrom(items);
}

export function hashMap(...kvs) {
  if (kvs.length % 2 !== 0) throw new Error("hash-map requires an even number of forms");
  let m = EMPTY_MAP;
  for (let i = 0; i < kvs.length; i += 2) m = m.assoc(kvs[i], kvs[i + 1]);
  return m;
}

export function hashSet(...items) {
  let s = EMPTY_SET;
  for (const item of items) s = s.conj(item);
  return s;
}

export function list(...items) {
  let lst = EMPTY_LIST;
  for (let i = items.length - 1; i >= 0; i--) lst = lst.conj(items[i]);
  return lst;
}

export function cons(x, coll) {
  return new Cons(x, coll);
}

export function isKeyword(x) {
  return x instanceof Keyword;
}
export function isSymbol(x) {
  return x instanceof Sym;
}
export function isChar(x) {
  return x instanceof Char;
}
export function isList(x) {
  return x instanceof PersistentList || x instanceof EmptyList;
}
export function isVector(x) {
  return x instanceof Vector;
}
export function isMap(x) {
  return x instanceof HashMap;
}
export function isSet(x) {
  return x instanceof HashSet;
}
export function isSeq(x) {
  return (
    x instanceof PersistentList ||
    x instanceof Cons ||
    x instanceof IndexedSeq ||
    x instanceof ChunkedSeq ||
    x instanceof LazySeq
  );
}
export function isSequential(x) {
  return isSeq(x) || x instanceof Vector || x instanceof EmptyList;
}
export function isAssociative(x) {
  return x instanceof HashMap || x instanceof Vector;
}
export function isCounted(x) {
  return (
    x instanceof Vector ||
    x instanceof HashMap ||
    x instanceof HashSet ||
    x instanceof PersistentList ||
    x instanceof EmptyList
  );
}
export function isColl(x) {
  return isSequential(x) || x instanceof HashMap || x instanceof HashSet;
}
export function isPlainObject(x) {
  if (x == null || typeof x !== "object") return false;
  const proto = Object.getPrototypeOf(x);
  return proto === Object.prototype || proto === null;
}

export function isJsIterable(x) {
  return x != null && typeof x === "object" && typeof x[Symbol.iterator] === "function";
}

export function isSeqable(x) {
  return (
    x == null ||
    typeof x === "string" ||
    Array.isArray(x) ||
    isColl(x) ||
    x instanceof LazySeq ||
    x instanceof Map ||
    x instanceof Set ||
    isPlainObject(x) ||
    isJsIterable(x)
  );
}

export function canMeta(x) {
  return (
    x instanceof Sym ||
    x instanceof Keyword ||
    x instanceof PersistentList ||
    x instanceof EmptyList ||
    x instanceof Cons ||
    x instanceof Vector ||
    x instanceof HashMap ||
    x instanceof HashSet ||
    x instanceof LazySeq ||
    x instanceof IndexedSeq ||
    x instanceof ChunkedSeq
  );
}

export function withMeta(x, meta) {
  if (!canMeta(x)) throw new Error("with-meta is not supported on " + prStr(x));
  const copy = Object.assign(Object.create(Object.getPrototypeOf(x)), x);
  copy.meta = meta;
  return copy;
}

export function meta(x) {
  if (x && Object.prototype.hasOwnProperty.call(x, "meta")) return x.meta ?? null;
  return null;
}

export function seq(x) {
  if (x == null) return null;
  if (x instanceof LazySeq) {
    const v = x.sval();
    return seq(v);
  }
  if (x instanceof Cons) return x;
  if (x instanceof PersistentList) return x;
  if (x instanceof EmptyList) return null;
  if (x instanceof IndexedSeq) return x.index < x.items.length ? x : null;
  if (x instanceof ChunkedSeq) return x.index < x.chunk.length ? x : null;
  if (x instanceof Vector) return x.count ? vectorChunk(x, 0) : null;
  if (x instanceof HashMap) return x.count ? mapSeq(x, 0) : null;
  if (x instanceof HashSet) return x.count ? setSeq(x, 0) : null;
  if (typeof x === "string") {
    if (x.length === 0) return null;
    return new IndexedSeq([...x].map((ch) => new Char(ch)), 0);
  }
  if (Array.isArray(x)) return x.length ? new IndexedSeq(x, 0) : null;
  if (x instanceof Map) return jsMapSeq(x);
  if (isPlainObject(x)) return objectSeq(x);
  if (isJsIterable(x)) return iterableSeq(x);
  throw new Error("Don't know how to create ISeq from: " + describe(x));
}

function vectorChunk(vec, offset) {
  if (offset >= vec.count) return null;
  const end = Math.min(offset + CHUNK, vec.count);
  const chunk = new Array(end - offset);
  for (let i = offset; i < end; i++) chunk[i - offset] = vec.nth(i);
  return new ChunkedSeq(chunk, 0, new ChunkMore(() => vectorChunk(vec, end)));
}

function jsMapSeq(map) {
  if (map.size === 0) return null;
  const items = [];
  for (const [k, v] of map) items.push(vector(k, v == null ? null : v));
  return new IndexedSeq(items, 0);
}

function objectSeq(obj) {
  const keys = Object.keys(obj);
  if (keys.length === 0) return null;
  return new IndexedSeq(
    keys.map((k) => vector(k, obj[k] == null ? null : obj[k])),
    0,
  );
}

function iterableSeq(obj) {
  const items = [];
  for (const item of obj) items.push(item);
  return items.length ? new IndexedSeq(items, 0) : null;
}

function mapSeq(map, i) {
  if (i >= map.keys.length) return null;
  const k = map.keys[i];
  return new Cons(vector(k, map.get(k)), new LazySeq(() => mapSeq(map, i + 1)));
}

function setSeq(set, i) {
  if (i >= set.map.keys.length) return null;
  const k = set.map.keys[i];
  return new Cons(k, new LazySeq(() => setSeq(set, i + 1)));
}

export function first(x) {
  if (x == null) return null;
  const s = seq(x);
  if (!s) return null;
  if (
    s instanceof PersistentList ||
    s instanceof Cons ||
    s instanceof IndexedSeq ||
    s instanceof ChunkedSeq
  ) {
    return s.head;
  }
  return null;
}

export function next(x) {
  if (x == null) return null;
  const s = seq(x);
  if (!s) return null;
  return seq(s.rest());
}

export function rest(x) {
  const n = next(x);
  return n == null ? EMPTY_LIST : n;
}

export function toArray(x) {
  if (x instanceof Vector) {
    const out = new Array(x.count);
    for (let i = 0; i < x.count; i++) out[i] = x.nth(i);
    return out;
  }
  if (Array.isArray(x)) return x.slice();
  const out = [];
  for (let s = seq(x); s; s = next(s)) out.push(first(s));
  return out;
}

function hashString(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  return h;
}

function hashNumber(n) {
  if (Number.isNaN(n)) return 0;
  if (!Number.isFinite(n)) return n > 0 ? 1231 : -1231;
  if (Number.isInteger(n)) return n | 0;
  return hashString(String(n));
}

export function hash(x) {
  if (x == null) return 0;
  if (typeof x === "number") return hashNumber(x);
  if (typeof x === "string") return hashString(x);
  if (typeof x === "boolean") return x ? 1231 : 1237;
  if (x instanceof Keyword) return hashString(":" + symName(x)) ^ 0x9e3779b9;
  if (x instanceof Sym) return hashString("'" + symName(x));
  if (x instanceof Char) return x.value.codePointAt(0) || 0;
  if (x instanceof RegExp) return hashString("/" + x.source + "/" + x.flags);
  if (isSequential(x)) return hashSeq(x);
  if (x instanceof HashMap) {
    if (x._hash == null) x._hash = hashMapEntries(x);
    return x._hash;
  }
  if (x instanceof HashSet) return hashMapEntries(x.map) ^ 0x85ebca6b;
  return 0;
}

function hashSeq(x) {
  let h = 1;
  for (let s = seq(x); s; s = next(s)) h = (Math.imul(31, h) + hash(first(s))) | 0;
  return h;
}

function hashMapEntries(map) {
  let h = 0;
  for (const k of map.keys) h = (h + ((hash(k) ^ hash(map.get(k))) | 0)) | 0;
  return h;
}

export function equals(a, b) {
  if (a === b) return true;
  if (a == null || b == null) return false;
  if (typeof a === "number" || typeof b === "number") {
    return typeof a === "number" && typeof b === "number" && a === b;
  }
  if (typeof a === "string" || typeof b === "string") return a === b;
  if (typeof a === "boolean" || typeof b === "boolean") return a === b;
  if (a instanceof Keyword && b instanceof Keyword) return a.ns === b.ns && a.name === b.name;
  if (a instanceof Sym && b instanceof Sym) return a.ns === b.ns && a.name === b.name;
  if (a instanceof Char && b instanceof Char) return a.value === b.value;
  if (a instanceof RegExp && b instanceof RegExp) return a.source === b.source && a.flags === b.flags;
  if (isSequential(a) && isSequential(b)) return seqEquals(a, b);
  if (a instanceof HashSet && b instanceof HashSet) return setEquals(a, b);
  if (a instanceof HashMap && b instanceof HashMap) return mapEquals(a, b);
  return false;
}

function seqEquals(a, b) {
  let sa = seq(a);
  let sb = seq(b);
  while (sa && sb) {
    if (!equals(first(sa), first(sb))) return false;
    sa = next(sa);
    sb = next(sb);
  }
  return sa == null && sb == null;
}

function mapEquals(a, b) {
  if (a.count !== b.count) return false;
  for (const k of a.keys) {
    if (!b.has(k) || !equals(a.get(k), b.get(k))) return false;
  }
  return true;
}

function setEquals(a, b) {
  if (a.count !== b.count) return false;
  for (const k of a.map.keys) if (!b.has(k)) return false;
  return true;
}

function symName(x) {
  return x.ns ? x.ns + "/" + x.name : x.name;
}

const CHAR_NAMES = {
  "\n": "newline",
  " ": "space",
  "\t": "tab",
  "\r": "return",
  "\b": "backspace",
  "\f": "formfeed",
};

export let printLength = 100;

export function prStr(x) {
  return render(x, true, 0);
}

export function printStr(x) {
  return render(x, false, 0);
}

function render(x, readable, depth) {
  if (depth > 64) return "#";
  if (x == null) return "nil";
  if (x === true) return "true";
  if (x === false) return "false";
  if (typeof x === "number") {
    if (Number.isNaN(x)) return "##NaN";
    if (x === Infinity) return "##Inf";
    if (x === -Infinity) return "##-Inf";
    return String(x);
  }
  if (typeof x === "string") return readable ? JSON.stringify(x) : x;
  if (x instanceof Keyword) return ":" + symName(x);
  if (x instanceof Sym) return symName(x);
  if (x instanceof Char) {
    const named = CHAR_NAMES[x.value];
    if (named) return "\\" + named;
    if (x.value === "\\") return "\\\\";
    return "\\" + x.value;
  }
  if (x instanceof RegExp) return '#"' + x.source.replace(/"/g, '\\"') + '"';
  if (x instanceof Vector) return renderSeq("[", "]", x, readable, depth);
  if (x instanceof HashMap) return renderMap(x, readable, depth);
  if (x instanceof HashSet) return renderSeq("#{", "}", x, readable, depth);
  if (isSequential(x)) return renderSeq("(", ")", x, readable, depth);
  if (typeof x === "function") return "#object[Function]";
  if (x instanceof Atom) return "#object[Atom " + render(x.state, true, depth + 1) + "]";
  if (x instanceof Delay) return "#object[Delay " + (x.realized ? "realized" : "pending") + "]";
  if (x instanceof Reduced) return "#object[Reduced " + render(x.value, true, depth + 1) + "]";
  if (Array.isArray(x)) return renderSeq("#js [", "]", x, readable, depth);
  return "#object[" + describe(x) + "]";
}

function renderSeq(open, close, x, readable, depth) {
  const parts = [];
  let i = 0;
  for (let s = seq(x); s; s = next(s)) {
    if (i >= printLength) {
      parts.push("...");
      break;
    }
    parts.push(render(first(s), readable, depth + 1));
    i++;
  }
  return open + parts.join(" ") + close;
}

function renderMap(map, readable, depth) {
  const parts = [];
  let i = 0;
  for (const k of map.keys) {
    if (i >= printLength) {
      parts.push("...");
      break;
    }
    parts.push(render(k, readable, depth + 1) + " " + render(map.get(k), readable, depth + 1));
    i++;
  }
  return "{" + parts.join(", ") + "}";
}

function describe(x) {
  if (x == null) return "nil";
  return x.constructor?.name || typeof x;
}

export function isSymNamed(x, name, ns = null) {
  return x instanceof Sym && x.name === name && (x.ns || null) === ns;
}
