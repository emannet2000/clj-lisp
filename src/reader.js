// A Clojure reader. Syntax-quote is expanded while reading, the same way
// Clojure expands it, into seq / concat / list / quote forms.
import {
  Char,
  Cons,
  EMPTY_LIST,
  HashMap,
  HashSet,
  JsLit,
  Keyword,
  Sym,
  Vector,
  canMeta,
  cons,
  first,
  hashMap,
  hashSet,
  isList,
  keyword,
  list,
  meta,
  next,
  prStr,
  seq,
  symbol,
  toArray,
  vector,
  withMeta,
} from "./data.js";
import { CORE_FNS, CORE_MACROS, SPECIALS } from "./registry.js";

export const EOF = Symbol.for("clj-lisp.eof");
const CONTINUE = Symbol("continue");

let autoId = 0;
function nextAutoId() {
  return ++autoId;
}

export function defaultResolver(ns = "user") {
  const refers = new Map();
  for (const name of Object.keys(CORE_FNS)) {
    refers.set(name, { ns: "cljs.core", name });
  }
  for (const name of CORE_MACROS) {
    refers.set(name, { ns: "cljs.core", name });
  }
  return { ns, aliases: new Map(), refers };
}

export function readString(source, resolver = defaultResolver()) {
  return new Reader(source, resolver).readAll();
}

export function readOne(source, resolver = defaultResolver()) {
  const form = new Reader(source, resolver).read();
  return form === EOF ? null : form;
}

export class Reader {
  constructor(source, resolver = defaultResolver()) {
    this.s = String(source);
    this.i = 0;
    this.line = 1;
    this.col = 1;
    this.prevLine = 1;
    this.prevCol = 1;
    this.resolver = resolver;
    this.argEnv = null;
    this.gensymEnv = null;
  }

  readAll() {
    const forms = [];
    for (;;) {
      const form = this.read();
      if (form === EOF) return forms;
      forms.push(form);
    }
  }

  read() {
    for (;;) {
      const ch = this.read1();
      if (ch == null) return EOF;
      if (isWhitespace(ch)) continue;
      if (isDigit(ch)) return this.readNumber(ch);
      if ((ch === "+" || ch === "-") && isDigit(this.peek())) return this.readNumber(ch);
      const macro = this.readMacro(ch);
      if (macro === CONTINUE) continue;
      if (macro !== undefined) return macro;
      return this.interpretToken(this.readToken(ch));
    }
  }

  fail(message) {
    const file = this.resolver && this.resolver.file;
    const error = file
      ? new Error(`${file}:${this.line}:${this.col}: ${message}`)
      : new Error(`${message} (${this.line}:${this.col})`);
    if (file) error.located = true;
    throw error;
  }

  peek() {
    return this.i < this.s.length ? this.s[this.i] : undefined;
  }

  read1() {
    if (this.i >= this.s.length) return undefined;
    const ch = this.s[this.i++];
    this.prevLine = this.line;
    this.prevCol = this.col;
    if (ch === "\n") {
      this.line++;
      this.col = 1;
    } else {
      this.col++;
    }
    return ch;
  }

  unread() {
    if (this.i === 0) return;
    this.i--;
    this.line = this.prevLine;
    this.col = this.prevCol;
  }

  readToken(init) {
    let token = init;
    for (;;) {
      const ch = this.peek();
      if (ch == null || isWhitespace(ch) || isTerminatingMacro(ch)) return token;
      token += this.read1();
    }
  }

  readMacro(ch) {
    switch (ch) {
      case '"':
        return this.readString();
      case ";":
        this.skipLine();
        return CONTINUE;
      case "'":
        return list(symbol("quote"), this.readForm());
      case "@":
        return list(symbol("deref"), this.readForm());
      case "^":
        return this.readMeta();
      case "`":
        return this.readSyntaxQuote();
      case "~":
        return this.readUnquote();
      case "(":
        return this.readList();
      case ")":
        this.fail("Unmatched delimiter: )");
        break;
      case "[":
        return vector(...this.readDelimited("]"));
      case "]":
        this.fail("Unmatched delimiter: ]");
        break;
      case "{":
        return this.finishMap(this.readDelimited("}"));
      case "}":
        this.fail("Unmatched delimiter: }");
        break;
      case "\\":
        return this.readChar();
      case "%":
        return this.readArg();
      case "#":
        return this.readDispatch();
      default:
        return undefined;
    }
  }

  readForm() {
    const form = this.read();
    if (form === EOF) this.fail("EOF while reading");
    return form;
  }

  readDelimited(end) {
    const startLine = this.line;
    const forms = [];
    for (;;) {
      this.skipWhitespace();
      if (this.peek() == null) this.fail("EOF while reading, starting at line " + startLine);
      if (this.peek() === end) {
        this.read1();
        return forms;
      }
      forms.push(this.readForm());
    }
  }

  skipWhitespace() {
    for (;;) {
      const ch = this.peek();
      if (ch == null || !isWhitespace(ch)) return;
      this.read1();
    }
  }

  skipLine() {
    for (;;) {
      const ch = this.read1();
      if (ch == null || ch === "\n") return;
    }
  }

  readList() {
    const line = this.line;
    const column = this.col - 1;
    const forms = this.readDelimited(")");
    if (forms.length === 0) return EMPTY_LIST;
    return withMeta(list(...forms), hashMap(keyword("line"), line, keyword("column"), column));
  }

  finishMap(forms) {
    if (forms.length % 2 !== 0) this.fail("Map literal must contain an even number of forms");
    return hashMap(...forms);
  }

  readString() {
    let out = "";
    for (;;) {
      const ch = this.read1();
      if (ch == null) this.fail("EOF while reading string");
      if (ch === '"') return out;
      if (ch !== "\\") {
        out += ch;
        continue;
      }
      const esc = this.read1();
      if (esc == null) this.fail("EOF while reading string escape");
      const simple = { n: "\n", t: "\t", r: "\r", b: "\b", f: "\f", "\\": "\\", '"': '"' };
      if (simple[esc] != null) out += simple[esc];
      else if (esc === "u") {
        let hex = "";
        for (let i = 0; i < 4; i++) {
          const h = this.read1();
          if (h == null) this.fail("EOF in unicode escape");
          hex += h;
        }
        const code = Number.parseInt(hex, 16);
        if (Number.isNaN(code)) this.fail("Invalid unicode escape: \\u" + hex);
        out += String.fromCharCode(code);
      } else out += esc;
    }
  }

  readChar() {
    const ch = this.read1();
    if (ch == null) this.fail("EOF while reading character");
    const token = this.readToken(ch);
    if (token.length === 1) return new Char(token);
    const named = {
      newline: "\n",
      space: " ",
      tab: "\t",
      return: "\r",
      backspace: "\b",
      formfeed: "\f",
    };
    if (named[token]) return new Char(named[token]);
    if (token.startsWith("u") && /^u[0-9a-fA-F]{4}$/.test(token)) {
      return new Char(String.fromCharCode(Number.parseInt(token.slice(1), 16)));
    }
    this.fail("Unsupported character: \\" + token);
  }

  readNumber(init) {
    let token = init;
    for (;;) {
      const ch = this.peek();
      if (ch == null || isWhitespace(ch) || isMacro(ch)) break;
      token += this.read1();
    }
    return matchNumber(token, (message) => this.fail(message));
  }

  readDispatch() {
    const ch = this.read1();
    if (ch == null) this.fail("EOF while reading dispatch");
    if (ch === "{") return this.readSet();
    if (ch === "(") return this.readAnonFn();
    if (ch === '"') return this.readRegex();
    if (ch === "_") {
      this.readForm();
      return CONTINUE;
    }
    if (ch === "'") return list(symbol("var"), this.readForm());
    if (ch === "!") {
      this.skipLine();
      return CONTINUE;
    }
    if (ch === "^") return this.readMeta();
    if (ch === "#") return this.readSymbolic();
    if (ch === "?") return this.readCond();
    if (ch === ":") return this.readNamespacedMap();
    if (ch === "<") this.fail("Unreadable form");
    this.unread();
    const tag = this.readForm();
    const form = this.readForm();
    if (tag instanceof Sym && tag.ns == null && tag.name === "js") return new JsLit(form);
    this.fail("No reader function for tag " + prStr(tag));
  }

  readSet() {
    const forms = this.readDelimited("}");
    let set = hashSet();
    for (const form of forms) {
      if (set.has(form)) this.fail("Duplicate key in set: " + prStr(form));
      set = set.conj(form);
    }
    return set;
  }

  readRegex() {
    // Keep backslashes for the regexp engine. #"\s+" is whitespace, not "s+".
    let pattern = "";
    for (;;) {
      const ch = this.read1();
      if (ch == null) this.fail("EOF while reading regex");
      if (ch === '"') break;
      if (ch === "\\") {
        const esc = this.read1();
        if (esc == null) this.fail("EOF while reading regex");
        pattern += "\\" + esc;
        continue;
      }
      pattern += ch;
    }
    try {
      return new RegExp(pattern);
    } catch (error) {
      this.fail("Invalid regex: " + error.message);
    }
  }

  readAnonFn() {
    if (this.argEnv) this.fail("Nested #()s are not allowed");
    this.unread();
    this.argEnv = new Map();
    try {
      const form = this.readForm();
      let high = 0;
      let rest = null;
      for (const key of this.argEnv.keys()) {
        if (key === -1) rest = this.argEnv.get(key);
        else high = Math.max(high, key);
      }
      const params = [];
      for (let i = 1; i <= high; i++) params.push(this.argEnv.get(i) || garg(i));
      if (rest) params.push(symbol("&"), rest);
      return list(symbol("fn*"), vector(...params), form);
    } finally {
      this.argEnv = null;
    }
  }

  readArg() {
    const token = this.readToken("%");
    if (!this.argEnv) return this.interpretToken(token);
    const match = token.match(/^%(?:(&)|([1-9][0-9]*))?$/);
    if (!match) this.fail("arg literal must be %, %& or %integer");
    const n = match[1] != null ? -1 : match[2] != null ? Number(match[2]) : 1;
    if (!this.argEnv.has(n)) {
      const prefix = n === -1 ? "rest" : "p" + n;
      this.argEnv.set(n, symbol(prefix + "__" + nextAutoId() + "#"));
    }
    return this.argEnv.get(n);
  }

  readSymbolic() {
    const form = this.readForm();
    if (form instanceof Sym && form.ns == null && form.name === "Inf") return Infinity;
    if (form instanceof Sym && form.ns == null && form.name === "-Inf") return -Infinity;
    if (form instanceof Sym && form.ns == null && form.name === "NaN") return NaN;
    this.fail("Unknown symbolic value: ##" + prStr(form));
  }

  readCond() {
    let splicing = false;
    if (this.peek() === "@") {
      this.read1();
      splicing = true;
    }
    this.skipWhitespace();
    if (this.peek() !== "(") this.fail("Reader conditional body must be a list");
    this.read1();
    const forms = this.readDelimited(")");
    if (forms.length % 2 !== 0) this.fail("Reader conditional requires feature/form pairs");
    for (let i = 0; i < forms.length; i += 2) {
      const feature = forms[i];
      if (!(feature instanceof Keyword)) this.fail("Reader conditional feature must be a keyword");
      if (feature.ns == null && (feature.name === "cljs" || feature.name === "default")) {
        if (splicing) this.fail("Splicing reader conditionals are not supported");
        return forms[i + 1];
      }
    }
    return CONTINUE;
  }

  readNamespacedMap() {
    let ns;
    if (this.peek() === ":") {
      this.read1();
      if (this.peek() === "{") ns = this.resolver.ns || "user";
      else {
        const alias = this.readForm();
        if (!(alias instanceof Sym) || alias.ns) this.fail("Invalid namespace alias in namespaced map");
        ns = this.resolver.aliases.get(alias.name);
        if (!ns) this.fail("Unknown auto-resolved namespace alias: " + alias.name);
      }
    } else {
      const name = this.readForm();
      if (!(name instanceof Sym) || name.ns) this.fail("Namespaced map must specify a namespace");
      ns = name.name;
    }
    this.skipWhitespace();
    if (this.peek() !== "{") this.fail("Namespaced map literal must be a map");
    this.read1();
    const forms = this.readDelimited("}");
    if (forms.length % 2 !== 0) this.fail("Namespaced map literal must contain an even number of forms");
    const pairs = [];
    for (let i = 0; i < forms.length; i += 2) {
      pairs.push(qualifyMapKey(forms[i], ns), forms[i + 1]);
    }
    return hashMap(...pairs);
  }

  readMeta() {
    const metaForm = this.readForm();
    let metaMap;
    if (metaForm instanceof Sym || typeof metaForm === "string") metaMap = hashMap(keyword("tag"), metaForm);
    else if (metaForm instanceof Keyword) metaMap = hashMap(metaForm, true);
    else if (metaForm instanceof HashMap) metaMap = metaForm;
    else this.fail("Metadata must be a symbol, keyword, string, or map");
    const form = this.readForm();
    if (!canMeta(form)) this.fail("Metadata can only be applied to collections and symbols");
    const existing = meta(form);
    if (existing instanceof HashMap) {
      let merged = existing;
      for (const [k, v] of metaMap.entries()) merged = merged.assoc(k, v);
      metaMap = merged;
    }
    return withMeta(form, metaMap);
  }

  readUnquote() {
    if (this.peek() === "@") {
      this.read1();
      return list(symbol("cljs.core", "unquote-splicing"), this.readForm());
    }
    return list(symbol("cljs.core", "unquote"), this.readForm());
  }

  readSyntaxQuote() {
    const prev = this.gensymEnv;
    this.gensymEnv = new Map();
    try {
      return this.syntaxQuote(this.readForm());
    } finally {
      this.gensymEnv = prev;
    }
  }

  syntaxQuote(form) {
    let ret;
    if (form instanceof Sym && form.ns == null && SPECIALS.has(form.name)) {
      ret = list(symbol("quote"), form);
    } else if (form instanceof Sym) {
      ret = list(symbol("quote"), this.resolveQuotedSymbol(form));
    } else if (isUnquote(form)) {
      return second(form);
    } else if (isUnquoteSplicing(form)) {
      this.fail("unquote-splicing outside of a sequence");
    } else if (form instanceof HashMap) {
      const flat = [];
      for (const [k, v] of form.entries()) flat.push(k, v);
      ret = list(
        symbol("cljs.core", "apply"),
        symbol("cljs.core", "hash-map"),
        list(symbol("cljs.core", "seq"), expandConcat(this.sqExpandList(flat))),
      );
    } else if (form instanceof JsLit) {
      ret = form;
    } else if (form instanceof Vector) {
      ret = list(
        symbol("cljs.core", "apply"),
        symbol("cljs.core", "vector"),
        list(symbol("cljs.core", "seq"), expandConcat(this.sqExpandList(toArray(form)))),
      );
    } else if (form instanceof HashSet) {
      ret = list(
        symbol("cljs.core", "apply"),
        symbol("cljs.core", "hash-set"),
        list(symbol("cljs.core", "seq"), expandConcat(this.sqExpandList(toArray(form)))),
      );
    } else if (isList(form) || form instanceof Cons) {
      if (seq(form) == null) ret = list(symbol("cljs.core", "list"));
      else {
        ret = list(symbol("cljs.core", "seq"), expandConcat(this.sqExpandList(toArray(form))));
      }
    } else if (
      form instanceof Keyword ||
      typeof form === "number" ||
      typeof form === "string" ||
      form instanceof Char
    ) {
      ret = form;
    } else if (form == null || form === true || form === false) {
      ret = form;
    } else if (form instanceof RegExp) {
      ret = form;
    } else {
      ret = list(symbol("quote"), form);
    }

    const formMeta = meta(form);
    if (formMeta instanceof HashMap && formMeta.count > 0) {
      let kept = formMeta;
      if (kept.has(keyword("line"))) kept = kept.without(keyword("line"));
      if (kept.has(keyword("column"))) kept = kept.without(keyword("column"));
      if (kept.count > 0) return list(symbol("cljs.core", "with-meta"), ret, this.syntaxQuote(kept));
    }
    return ret;
  }

  sqExpandList(items) {
    const parts = [];
    for (const item of items) {
      if (isUnquote(item)) parts.push(list(symbol("cljs.core", "list"), second(item)));
      else if (isUnquoteSplicing(item)) parts.push(second(item));
      else parts.push(list(symbol("cljs.core", "list"), this.syntaxQuote(item)));
    }
    return list(...parts);
  }

  resolveQuotedSymbol(sym) {
    if (sym.ns == null && sym.name.endsWith("#")) {
      if (!this.gensymEnv) this.fail("Gensym literal not in syntax-quote");
      let generated = this.gensymEnv.get(sym.name);
      if (!generated) {
        generated = symbol(sym.name.slice(0, -1) + "__" + nextAutoId() + "__auto__");
        this.gensymEnv.set(sym.name, generated);
      }
      return generated;
    }
    if (sym.ns == null && (sym.name.endsWith(".") || sym.name.startsWith("."))) return sym;
    if (sym.ns) {
      const aliased = this.resolver.aliases.get(sym.ns);
      return aliased ? symbol(aliased, sym.name) : sym;
    }
    const referred = this.resolver.refers?.get(sym.name);
    if (referred) return symbol(referred.ns, referred.name);
    if (Object.prototype.hasOwnProperty.call(CORE_FNS, sym.name) || CORE_MACROS.has(sym.name)) {
      return symbol("cljs.core", sym.name);
    }
    return symbol(this.resolver.ns || "user", sym.name);
  }

  interpretToken(token) {
    if (token === "nil") return null;
    if (token === "true") return true;
    if (token === "false") return false;
    if (token.startsWith(":")) return this.keywordToken(token);
    if (looksLikeNumber(token)) return matchNumber(token, (message) => this.fail(message));
    return this.symbolToken(token);
  }

  keywordToken(token) {
    if (token === ":" || token === "::") this.fail("Invalid keyword: " + token);
    if (token.startsWith("::")) {
      const body = token.slice(2);
      const slash = body.indexOf("/");
      if (slash === -1) return keyword(this.resolver.ns || "user", checkName(body, this));
      const alias = body.slice(0, slash);
      const name = body.slice(slash + 1);
      const ns = this.resolver.aliases.get(alias);
      if (!ns) this.fail("Unknown auto-resolved namespace alias: " + alias);
      return keyword(ns, checkName(name, this));
    }
    const sym = this.symbolToken(token.slice(1));
    return keyword(sym.ns, sym.name);
  }

  symbolToken(token) {
    if (token === "/") return symbol("/");
    const slash = token.indexOf("/");
    if (slash === -1) return symbol(checkName(token, this));
    if (slash === 0 || slash !== token.lastIndexOf("/")) this.fail("Invalid symbol: " + token);
    const ns = token.slice(0, slash);
    const name = token.slice(slash + 1);
    if (!name) this.fail("Invalid symbol: " + token);
    return symbol(checkName(ns, this), name === "/" ? name : checkName(name, this));
  }
}

function qualifyMapKey(key, ns) {
  if (key instanceof Keyword) {
    if (key.ns == null) return keyword(ns, key.name);
    if (key.ns === "_") return keyword(key.name);
    return key;
  }
  if (key instanceof Sym) {
    if (key.ns == null) return symbol(ns, key.name);
    if (key.ns === "_") return symbol(key.name);
  }
  return key;
}

function expandConcat(parts) {
  return cons(symbol("cljs.core", "concat"), parts);
}

function second(form) {
  const n = next(form);
  return n ? first(n) : null;
}

function isCall(form) {
  return isList(form) || form instanceof Cons;
}

function namedCall(form, name) {
  if (!isCall(form)) return false;
  const head = first(form);
  return head instanceof Sym && head.ns === "cljs.core" && head.name === name;
}

function isUnquote(form) {
  return namedCall(form, "unquote");
}

function isUnquoteSplicing(form) {
  return namedCall(form, "unquote-splicing");
}

function garg(n) {
  return symbol((n === -1 ? "rest" : "p" + n) + "__" + nextAutoId() + "#");
}

function isWhitespace(ch) {
  return ch === "," || ch === " " || ch === "\n" || ch === "\r" || ch === "\t" || ch === "\f";
}

function isDigit(ch) {
  return ch >= "0" && ch <= "9";
}

function isMacro(ch) {
  return '"\';@^`~()[]{}\\%#'.includes(ch);
}

function isTerminatingMacro(ch) {
  return ch !== "#" && ch !== "'" && ch !== "%" && isMacro(ch);
}

function looksLikeNumber(token) {
  return /^[-+]?(?:\d|\.\d)/.test(token);
}

function matchNumber(token, fail) {
  if (/^[-+]?[0-9]+\/[0-9]+$/.test(token)) fail("Ratios are not supported: " + token);
  if (/^[-+]?0[xX][0-9a-fA-F]+$/.test(token)) {
    const sign = token.startsWith("-") ? -1 : 1;
    return sign * Number.parseInt(token.replace(/^[-+]?0[xX]/, ""), 16);
  }
  if (/^[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?$/.test(token)) return Number(token);
  fail("Invalid number: " + token);
}

function checkName(name, reader) {
  if (!name) reader.fail("Invalid symbol");
  const firstChar = [...name][0];
  if (isDigit(firstChar)) reader.fail("Invalid symbol: " + name);
  if (firstChar === ":" || name.includes(":")) reader.fail("Invalid symbol: " + name);
  return name;
}
