// Compile ClojureScript-style forms to JavaScript.
// execute() evaluates in this process. transpile() emits an ES module.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { EOF, Reader } from "./reader.js";
import { builtinMacros } from "./macros.js";
import * as runtime from "./runtime.js";
import {
  CORE_FNS,
  SET_FNS,
  SPECIALS,
  STRING_FNS,
  builtinRuntimeNs,
} from "./registry.js";
import {
  Char,
  Cons,
  EmptyList,
  HashMap,
  HashSet,
  IndexedSeq,
  JsLit,
  Keyword,
  LazySeq,
  PersistentList,
  Sym,
  Vector,
  canMeta,
  hashMap,
  keyword,
  list,
  meta,
  prStr,
  symbol,
  toArray,
  withMeta,
} from "./data.js";

const RUNTIME_FILE = fileURLToPath(new URL("./runtime.js", import.meta.url));

const RESERVED = new Set(
  `break case catch class const continue debugger default delete do else export
   extends finally for function if import in instanceof new return super switch
   this throw try typeof var void while with yield enum await implements interface
   let package private protected public static arguments eval null true false`
    .split(/\s+/),
);

const MUNGE = {
  "-": "_",
  ":": "_COLON_",
  "+": "_PLUS_",
  ">": "_GT_",
  "<": "_LT_",
  "=": "_EQ_",
  "~": "_TILDE_",
  "!": "_BANG_",
  "@": "_CIRCA_",
  "#": "_SHARP_",
  "'": "_SQUOTE_",
  '"': "_DQUOTE_",
  "%": "_PERCENT_",
  "^": "_CARET_",
  "&": "_AMPERSAND_",
  "*": "_STAR_",
  "|": "_BAR_",
  "{": "_LBRACE_",
  "}": "_RBRACE_",
  "[": "_LBRACK_",
  "]": "_RBRACK_",
  "/": "_SLASH_",
  "\\": "_BSLASH_",
  "?": "_QMARK_",
  ".": "_DOT_",
};

function munge(name) {
  let out = "";
  for (const ch of name) {
    if (MUNGE[ch]) out += MUNGE[ch];
    else if (/[A-Za-z0-9_$]/.test(ch)) out += ch;
    else out += "_" + ch.codePointAt(0).toString(16) + "_";
  }
  if (!out || RESERVED.has(out) || /^[0-9]/.test(out)) out += "$";
  return out;
}

function defaultRefers() {
  const refers = new Map();
  for (const name of Object.keys(CORE_FNS)) refers.set(name, { ns: "cljs.core", name });
  return refers;
}

export function createEnv(options = {}) {
  return {
    ns: "user",
    moduleNs: "user",
    aliases: new Map(),
    refers: defaultRefers(),
    defs: new Map(),
    macros: new Map(),
    builtinMacros: builtinMacros(),
    locals: [],
    loopStack: [],
    uid: 0,
    unit: 1,
    nextUnit: 1,
    mode: options.mode || "eval",
    rtOverride: null,
    statements: [],
    imports: [],
    definedHere: [],
    vars: options.vars || {},
    compiledNs: new Set(),
    compiling: new Set(),
    sourcePaths: options.sourcePaths ? [...options.sourcePaths] : [process.cwd()],
    outDir: options.outDir || null,
    file: options.file || null,
    nsFiles: new Map(),
    locs: [],
    source: null,
    loc: null,
    locForm: null,
  };
}

function snapshotEnv(env) {
  return {
    ns: env.ns,
    moduleNs: env.moduleNs,
    aliases: new Map(env.aliases),
    refers: new Map(env.refers),
    defs: new Map(env.defs),
    macros: new Map(env.macros),
    statements: env.statements.slice(),
    imports: env.imports.slice(),
    definedHere: env.definedHere.slice(),
    compiledNs: new Set(env.compiledNs),
    nsFiles: new Map(env.nsFiles),
    uid: env.uid,
    unit: env.unit,
    nextUnit: env.nextUnit,
    file: env.file,
    outDir: env.outDir,
    mode: env.mode,
    sourcePaths: env.sourcePaths.slice(),
    locs: env.locs.slice(),
    source: env.source,
    loc: env.loc,
    locForm: env.locForm,
  };
}

function restoreEnv(env, snap) {
  env.ns = snap.ns;
  env.moduleNs = snap.moduleNs;
  env.aliases = snap.aliases;
  env.refers = snap.refers;
  env.defs = snap.defs;
  env.macros = snap.macros;
  env.statements = snap.statements;
  env.imports = snap.imports;
  env.definedHere = snap.definedHere;
  env.compiledNs = snap.compiledNs;
  env.nsFiles = snap.nsFiles;
  env.uid = snap.uid;
  env.unit = snap.unit;
  env.nextUnit = snap.nextUnit;
  env.file = snap.file;
  env.outDir = snap.outDir;
  env.mode = snap.mode;
  env.sourcePaths = snap.sourcePaths;
  env.locs = snap.locs;
  env.source = snap.source;
  env.loc = snap.loc;
  env.locForm = snap.locForm;
}

function R(env) {
  return env.rtOverride || (env.mode === "module" ? "$$RT" : "rt");
}

function locOf(form) {
  const m = meta(form);
  if (!(m instanceof HashMap)) return null;
  const line = m.get(keyword("line"));
  const column = m.get(keyword("column"));
  if (typeof line !== "number") return null;
  return { line, column: typeof column === "number" ? column : 1 };
}

function copyLoc(from, to) {
  const loc = locOf(from);
  if (!loc || to == null || !canMeta(to) || locOf(to)) return to;
  let m = meta(to);
  if (!(m instanceof HashMap)) m = hashMap();
  return withMeta(to, m.assoc(keyword("line"), loc.line).assoc(keyword("column"), loc.column));
}

function locatedError(env, form, error) {
  if (error && error.located) throw error;
  const own = form == null ? null : locOf(form);
  const loc = own || env.loc;
  if (!error || !loc) throw error;
  const file = env.file || "<repl>";
  const shown = own ? form : env.locForm || form;
  const wrapped = new Error(`${file}:${loc.line}:${loc.column}: ${error.message}\n  ${prStr(shown)}`);
  wrapped.located = true;
  wrapped.cause = error;
  throw wrapped;
}

function withLoc(env, form, fn) {
  const own = locOf(form);
  const prevLoc = env.loc;
  const prevForm = env.locForm;
  if (own) {
    env.loc = own;
    env.locForm = form;
  }
  try {
    return fn(own);
  } catch (error) {
    throw locatedError(env, form, error);
  } finally {
    env.loc = prevLoc;
    env.locForm = prevForm;
  }
}

function markSource(env, loc, code) {
  if (!loc || env.mode !== "module" || !env.file || env.rtOverride) return code;
  const id = env.locs.length;
  env.locs.push(loc);
  return `\uE000${id}\uE001${code}`;
}

function fresh(env, name) {
  return munge(name || "G") + "_" + ++env.uid;
}

function realize(form) {
  while (form instanceof LazySeq) form = form.sval();
  return form;
}

function isCallForm(form) {
  return form instanceof PersistentList || form instanceof Cons || form instanceof IndexedSeq;
}

function formsOf(form) {
  return toArray(realize(form));
}

function specialName(sym) {
  if (!(sym instanceof Sym) || sym.ns != null) return null;
  return SPECIALS.has(sym.name) ? sym.name : null;
}

function isSpecialCall(form, name) {
  const value = realize(form);
  if (!isCallForm(value)) return false;
  const items = formsOf(value);
  return specialName(items[0]) === name;
}

function lookupLocal(env, name) {
  for (let i = env.locals.length - 1; i >= 0; i--) {
    const found = env.locals[i].get(name);
    if (found) return found;
  }
  return null;
}

function isJsPath(name) {
  return /^[A-Za-z_$][A-Za-z0-9_$]*(\.[A-Za-z_$][A-Za-z0-9_$]*)*$/.test(name);
}

function wrapExpr(expr) {
  if (/^[A-Za-z_$][A-Za-z0-9_$]*(\.[A-Za-z_$][A-Za-z0-9_$]*)*$/.test(expr)) return expr;
  return `(${expr})`;
}

function propAccess(name) {
  if (/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(name)) return "." + name;
  return `[${JSON.stringify(name)}]`;
}

function memberExpr(objExpr, member, callArgs) {
  const obj = wrapExpr(objExpr);
  const access = propAccess(member);
  if (callArgs == null) return `${obj}${access}`;
  return `${obj}${access}(${callArgs.join(", ")})`;
}

function findMacro(env, sym) {
  if (!(sym instanceof Sym)) return null;
  if (sym.ns == null && (specialName(sym) || sym.name.startsWith("."))) return null;
  if (sym.ns == null && lookupLocal(env, sym.name)) return null;
  if (sym.ns) {
    const ns = env.aliases.get(sym.ns) || sym.ns;
    if (ns === "cljs.core" || ns === "clojure.core") return env.builtinMacros.get(sym.name) || null;
    return env.macros.get(`${ns}/${sym.name}`) || null;
  }
  const localKey = `${env.ns}/${sym.name}`;
  if (env.macros.has(localKey)) return env.macros.get(localKey);
  if (env.defs.has(localKey) && !env.defs.get(localKey).macro) return null;
  const ref = env.refers.get(sym.name);
  if (ref) {
    const referred = env.macros.get(`${ref.ns}/${ref.name}`);
    if (referred) return referred;
    if (ref.ns === "cljs.core" || ref.ns === "clojure.core") return env.builtinMacros.get(ref.name) || null;
    return null;
  }
  return env.builtinMacros.get(sym.name) || null;
}

function macroexpand(env, form) {
  let current = realize(form);
  const origin = current;
  for (let i = 0; i < 128; i++) {
    if (!isCallForm(current)) return copyLoc(origin, current);
    const head = formsOf(current)[0];
    const macro = findMacro(env, head);
    if (!macro) return copyLoc(origin, current);
    const next = realize(macro(current));
    if (next === current) return current;
    current = next;
  }
  throw new Error("Macro expansion exceeded 128 iterations: " + prStr(form));
}

function valueDef(env, def) {
  if (def.macro) throw new Error(`Can't take the value of macro ${def.ns}/${def.name}`);
  if (env.rtOverride || env.mode !== "module") {
    if (!env.rtOverride && def.js && def.unit === env.unit) return def.js;
    return `vars[${JSON.stringify(def.ns + "/" + def.name)}]`;
  }
  if (def.js && def.unit === env.unit) return def.js;
  return importExpr(env, def.ns, def.exportName);
}

function importExpr(env, nsName, exportName) {
  let dep = env.imports.find((item) => item.ns === nsName);
  if (!dep) {
    const file = env.nsFiles.get(nsName);
    if (!file) throw new Error("Namespace is not loaded: " + nsName);
    dep = { ns: nsName, file, local: fresh(env, nsName.replaceAll(".", "_")) };
    env.imports.push(dep);
  }
  return `${dep.local}.${exportName}`;
}

function resolveQualified(env, ns, name) {
  if (ns === "cljs.core" || ns === "clojure.core") {
    if (Object.prototype.hasOwnProperty.call(CORE_FNS, name)) return `${R(env)}.${CORE_FNS[name]}`;
    if (env.builtinMacros.has(name)) throw new Error("Can't take the value of macro " + name);
    throw new Error(`Unable to resolve symbol: ${ns}/${name}`);
  }
  const bucket = builtinRuntimeNs(ns);
  if (bucket === "clojure_string") {
    if (!STRING_FNS[name]) throw new Error(`No such var: ${ns}/${name}`);
    return `${R(env)}.clojure_string.${STRING_FNS[name]}`;
  }
  if (bucket === "clojure_set") {
    if (!SET_FNS[name]) throw new Error(`No such var: ${ns}/${name}`);
    return `${R(env)}.clojure_set.${SET_FNS[name]}`;
  }
  const def = env.defs.get(`${ns}/${name}`);
  if (!def) throw new Error(`Unable to resolve symbol: ${ns}/${name}`);
  return valueDef(env, def);
}

function resolveSymbol(env, sym) {
  if (!(sym instanceof Sym)) throw new Error("Not a symbol: " + prStr(sym));
  if (sym.ns === "js") {
    let name = sym.name;
    let ctor = false;
    if (name.endsWith(".")) {
      ctor = true;
      name = name.slice(0, -1);
    }
    if (!isJsPath(name)) throw new Error("Invalid JavaScript name: js/" + sym.name);
    return { expr: name, ctor };
  }
  if (specialName(sym)) throw new Error("Can't take the value of special form " + sym.name);
  if (sym.ns == null) {
    const local = lookupLocal(env, sym.name);
    if (local) return { expr: local.js, ctor: false };
    const own = env.defs.get(`${env.ns}/${sym.name}`);
    if (own) return { expr: valueDef(env, own), ctor: false };
    const ref = env.refers.get(sym.name);
    if (ref) return { expr: resolveQualified(env, ref.ns, ref.name), ctor: false };
    if (env.builtinMacros.has(sym.name)) throw new Error("Can't take the value of macro " + sym.name);
    throw new Error(`Unable to resolve symbol: ${sym.name}`);
  }
  const ns = env.aliases.get(sym.ns) || sym.ns;
  return { expr: resolveQualified(env, ns, sym.name), ctor: false };
}

function emitNumber(n) {
  if (Number.isNaN(n)) return "NaN";
  if (n === Infinity) return "Infinity";
  if (n === -Infinity) return "-Infinity";
  if (Object.is(n, -0)) return "-0";
  return String(n);
}

function emitKeyword(env, kw) {
  if (kw.ns == null) return `${R(env)}.keyword(${JSON.stringify(kw.name)})`;
  return `${R(env)}.keyword(${JSON.stringify(kw.ns)}, ${JSON.stringify(kw.name)})`;
}

function emitSymbol(env, sym) {
  if (sym.ns == null) return `${R(env)}.symbol(${JSON.stringify(sym.name)})`;
  return `${R(env)}.symbol(${JSON.stringify(sym.ns)}, ${JSON.stringify(sym.name)})`;
}

function emitRegex(re) {
  return `new RegExp(${JSON.stringify(re.source)}, ${JSON.stringify(re.flags)})`;
}

function emitQuoted(env, form) {
  const base = emitQuotedRaw(env, form);
  if (!canMeta(form)) return base;
  const m = meta(form);
  if (!(m instanceof HashMap) || m.count === 0) return base;
  let kept = m;
  if (kept.has(keyword("line"))) kept = kept.without(keyword("line"));
  if (kept.has(keyword("column"))) kept = kept.without(keyword("column"));
  if (kept.count === 0) return base;
  return `${R(env)}.withMeta(${base}, ${emitQuoted(env, kept)})`;
}

function emitQuotedRaw(env, form) {
  form = realize(form);
  if (form == null) return "null";
  if (form === true || form === false) return String(form);
  if (typeof form === "number") return emitNumber(form);
  if (typeof form === "string") return JSON.stringify(form);
  if (form instanceof Keyword) return emitKeyword(env, form);
  if (form instanceof Sym) return emitSymbol(env, form);
  if (form instanceof Char) return `${R(env)}.char(${JSON.stringify(form.value)})`;
  if (form instanceof RegExp) return emitRegex(form);
  if (form instanceof JsLit) return compileJsLit(env, form, true);
  if (form instanceof EmptyList) return `${R(env)}.list()`;
  if (form instanceof Vector) {
    return `${R(env)}.vector(${toArray(form).map((item) => emitQuoted(env, item)).join(", ")})`;
  }
  if (form instanceof HashMap) {
    const parts = [];
    for (const [k, v] of form.entries()) parts.push(emitQuoted(env, k), emitQuoted(env, v));
    return `${R(env)}.hashMap(${parts.join(", ")})`;
  }
  if (form instanceof HashSet) {
    return `${R(env)}.hashSet(${formsOf(form).map((item) => emitQuoted(env, item)).join(", ")})`;
  }
  if (isCallForm(form) || form instanceof PersistentList || form instanceof Cons) {
    return `${R(env)}.list(${formsOf(form).map((item) => emitQuoted(env, item)).join(", ")})`;
  }
  throw new Error("Cannot quote value: " + prStr(form));
}

function compileJsLit(env, lit, quoted) {
  const form = lit.form;
  const emit = quoted ? (value) => emitQuoted(env, value) : (value) => compileExpr(env, value);
  if (form instanceof Vector) return `[${toArray(form).map((item) => emit(item)).join(", ")}]`;
  if (form instanceof HashMap) {
    const props = [];
    for (const [k, v] of form.entries()) {
      let keyExpr;
      if (k instanceof Keyword) keyExpr = JSON.stringify(k.name);
      else if (typeof k === "string") keyExpr = JSON.stringify(k);
      else keyExpr = emit(k);
      const val = emit(v);
      if (typeof k === "string" || k instanceof Keyword) {
        const text = k instanceof Keyword ? k.name : k;
        if (/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(text)) props.push(`${text}: ${val}`);
        else props.push(`[${JSON.stringify(text)}]: ${val}`);
      } else {
        props.push(`[${keyExpr}]: ${val}`);
      }
    }
    return `({${props.join(", ")}})`;
  }
  throw new Error("#js expects a vector or a map");
}

function compileExpr(env, form) {
  const raw = realize(form);
  return withLoc(env, raw, (own) => {
    const expanded = macroexpand(env, raw);
    return markSource(env, own || locOf(expanded), compileExprExpanded(env, expanded));
  });
}

function compileExprExpanded(env, form) {
  if (form == null) return "null";
  if (form === true || form === false) return String(form);
  if (typeof form === "number") return emitNumber(form);
  if (typeof form === "string") return JSON.stringify(form);
  if (form instanceof Keyword) return emitKeyword(env, form);
  if (form instanceof Sym) return resolveSymbol(env, form).expr;
  if (form instanceof Char) return `${R(env)}.char(${JSON.stringify(form.value)})`;
  if (form instanceof RegExp) return emitRegex(form);
  if (form instanceof JsLit) return compileJsLit(env, form, false);
  if (form instanceof Vector) {
    return `${R(env)}.vector(${toArray(form).map((item) => compileExpr(env, item)).join(", ")})`;
  }
  if (form instanceof HashMap) {
    const parts = [];
    for (const [k, v] of form.entries()) parts.push(compileExpr(env, k), compileExpr(env, v));
    return `${R(env)}.hashMap(${parts.join(", ")})`;
  }
  if (form instanceof HashSet) {
    return `${R(env)}.hashSet(${formsOf(form).map((item) => compileExpr(env, item)).join(", ")})`;
  }
  if (Array.isArray(form)) {
    return `[${form.map((item) => compileExpr(env, item)).join(", ")}]`;
  }
  if (form && Object.getPrototypeOf(form) === Object.prototype) {
    const props = [];
    for (const [key, value] of Object.entries(form)) {
      const compiled = compileExpr(env, value);
      props.push(/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(key) ? `${key}: ${compiled}` : `[${JSON.stringify(key)}]: ${compiled}`);
    }
    return `({${props.join(", ")}})`;
  }
  if (form instanceof EmptyList) throw new Error("Can't call nil");
  if (isCallForm(form)) return compileCall(env, form);
  throw new Error("Cannot compile value: " + prStr(form));
}

function compileCall(env, form) {
  const items = formsOf(form);
  if (items.length === 0) throw new Error("Can't call nil");
  const head = items[0];
  if (head instanceof Sym && (head.ns === "cljs.core" || head.ns === "clojure.core")) {
    if (head.name === "unquote" || head.name === "unquote-splicing") {
      throw new Error(head.name + " is not allowed outside syntax-quote");
    }
  }
  const special = specialName(head);
  if (special) return compileSpecial(env, special, items);
  if (head instanceof Sym && head.ns == null && head.name.startsWith(".")) {
    return compileDotMethod(env, head.name.slice(1), items.slice(1));
  }
  const argExprs = items.slice(1).map((item) => compileExpr(env, item));
  if (head instanceof Sym) {
    const resolved = resolveSymbol(env, head);
    if (resolved.ctor) return `new ${wrapExpr(resolved.expr)}(${argExprs.join(", ")})`;
    return `${wrapExpr(resolved.expr)}(${argExprs.join(", ")})`;
  }
  return `${R(env)}.invoke(${compileExpr(env, head)}, ${argExprs.join(", ")})`;
}

function compileSpecial(env, name, items) {
  switch (name) {
    case "quote":
      return emitQuoted(env, items[1]);
    case "if":
      return compileIfExpr(env, items);
    case "do":
      return compileDoExpr(env, items.slice(1));
    case "let*":
      return compileBindings(env, items);
    case "loop*":
      return compileLoop(env, items);
    case "fn*":
      return compileFn(env, items);
    case "def":
    case "defmacro":
    case "ns":
      throw new Error(name + " is only allowed at the top level");
    case "recur":
      throw new Error("recur is not in tail position");
    case "throw":
      if (items.length < 2) throw new Error("throw requires an expression");
      return `(() => { throw ${compileExpr(env, items[1])}; })()`;
    case "try":
      return compileTry(env, items);
    case "new":
      return compileNew(env, items);
    case "set!":
      return compileSet(env, items);
    case ".":
      return compileDot(env, items);
    case "var":
      if (!(items[1] instanceof Sym)) throw new Error("var requires a symbol");
      return resolveSymbol(env, items[1]).expr;
    case "catch":
    case "finally":
      throw new Error(name + " outside try");
    default:
      throw new Error("Special form is not implemented: " + name);
  }
}

function compileIfExpr(env, items) {
  const test = compileExpr(env, items[1]);
  const thenExpr = compileExpr(env, items[2] === undefined ? null : items[2]);
  const elseExpr = compileExpr(env, items[3] === undefined ? null : items[3]);
  return `(${R(env)}.truthy(${test}) ? (${thenExpr}) : (${elseExpr}))`;
}

function compileDoExpr(env, body) {
  if (body.length === 0) return "null";
  if (body.length === 1) return compileExpr(env, body[0]);
  const lines = [];
  for (let i = 0; i < body.length - 1; i++) lines.push(`${compileExpr(env, body[i])};`);
  lines.push(`return ${compileExpr(env, body[body.length - 1])};`);
  return `(() => {\n${lines.join("\n")}\n})()`;
}

function compileBodyExpr(env, body) {
  return compileDoExpr(env, body);
}

function withLocals(env, fn) {
  env.locals.push(new Map());
  try {
    return fn();
  } finally {
    env.locals.pop();
  }
}

function bindPairs(env, pairs, decl) {
  if (pairs.length % 2 !== 0) throw new Error("Binding vector requires an even number of forms");
  const lines = [];
  const names = [];
  for (let i = 0; i < pairs.length; i += 2) {
    const sym = pairs[i];
    if (!(sym instanceof Sym) || sym.ns) throw new Error("Binding must be a simple symbol, got " + prStr(sym));
    const init = compileExpr(env, pairs[i + 1]);
    const js = fresh(env, sym.name);
    env.locals.at(-1).set(sym.name, { js });
    lines.push(`${decl} ${js} = ${init};`);
    names.push(js);
  }
  return { lines, names };
}

function compileBindings(env, items) {
  const pairs = formsOf(items[1]);
  const body = items.slice(2);
  return withLocals(env, () => {
    const { lines } = bindPairs(env, pairs, "const");
    const value = compileBodyExpr(env, body);
    return `(() => {\n${lines.join("\n")}\nreturn ${value};\n})()`;
  });
}

function compileLoop(env, items) {
  const pairs = formsOf(items[1]);
  const body = items.slice(2);
  return withLocals(env, () => {
    const { lines, names } = bindPairs(env, pairs, "let");
    env.loopStack.push({ params: names });
    try {
      const tail = compileTailBody(env, body);
      return `(() => {\n${lines.join("\n")}\nwhile (true) {\n${tail}\n}\n})()`;
    } finally {
      env.loopStack.pop();
    }
  });
}

function compileTail(env, form) {
  const raw = realize(form);
  return withLoc(env, raw, (own) => {
    const expanded = macroexpand(env, raw);
    let code;
    if (isSpecialCall(expanded, "recur")) code = compileRecur(env, formsOf(expanded));
    else if (isSpecialCall(expanded, "if")) code = compileIfTail(env, formsOf(expanded));
    else if (isSpecialCall(expanded, "do")) code = compileDoTail(env, formsOf(expanded).slice(1));
    else if (isSpecialCall(expanded, "let*")) code = compileLetTail(env, formsOf(expanded));
    else if (isSpecialCall(expanded, "throw")) {
      const items = formsOf(expanded);
      code = `throw ${compileExpr(env, items[1])};`;
    } else code = `return ${compileExpr(env, expanded)};`;
    return markSource(env, own || locOf(expanded), code);
  });
}

function compileTailBody(env, body) {
  if (body.length === 0) return "return null;";
  const lines = [];
  for (let i = 0; i < body.length - 1; i++) lines.push(`${compileExpr(env, body[i])};`);
  lines.push(compileTail(env, body[body.length - 1]));
  return lines.join("\n");
}

function compileIfTail(env, items) {
  const test = compileExpr(env, items[1]);
  const thenTail = compileTail(env, items[2] === undefined ? null : items[2]);
  const elseTail = compileTail(env, items[3] === undefined ? null : items[3]);
  return `if (${R(env)}.truthy(${test})) {\n${thenTail}\n} else {\n${elseTail}\n}`;
}

function compileDoTail(env, body) {
  return compileTailBody(env, body);
}

function compileLetTail(env, items) {
  const pairs = formsOf(items[1]);
  const body = items.slice(2);
  return withLocals(env, () => {
    const { lines } = bindPairs(env, pairs, "const");
    const tail = compileTailBody(env, body);
    return `{\n${lines.join("\n")}\n${tail}\n}`;
  });
}

function compileRecur(env, items) {
  const frame = env.loopStack.at(-1);
  if (!frame) throw new Error("recur is not in tail position");
  const args = items.slice(1);
  if (args.length !== frame.params.length) {
    throw new Error(`Wrong number of args (${args.length}) passed to recur, expected ${frame.params.length}`);
  }
  const temps = args.map((arg) => {
    const temp = "recur_" + ++env.uid;
    return { temp, expr: compileExpr(env, arg) };
  });
  const lines = temps.map((item) => `const ${item.temp} = ${item.expr};`);
  frame.params.forEach((name, i) => lines.push(`${name} = ${temps[i].temp};`));
  lines.push("continue;");
  return lines.join("\n");
}

function parseParams(vec) {
  const items = formsOf(vec);
  const fixed = [];
  let rest = null;
  for (let i = 0; i < items.length; i++) {
    const param = items[i];
    if (!(param instanceof Sym) || param.ns) throw new Error("Parameter must be a simple symbol");
    if (param.name === "&") {
      rest = items[++i];
      if (!(rest instanceof Sym) || rest.ns) throw new Error("Rest parameter must be a simple symbol");
      if (items[i + 1] !== undefined) throw new Error("Rest parameter must be last");
      break;
    }
    fixed.push(param);
  }
  return { fixed, rest };
}

function parseFn(items) {
  let i = 1;
  let name = null;
  if (items[i] instanceof Sym) {
    name = items[i];
    i++;
  }
  const arities = [];
  if (items[i] instanceof Vector) {
    arities.push({ params: items[i], body: items.slice(i + 1) });
  } else {
    for (; i < items.length; i++) {
      const clause = formsOf(items[i]);
      if (!(clause[0] instanceof Vector)) throw new Error("fn* arity must start with a vector");
      arities.push({ params: clause[0], body: clause.slice(1) });
    }
  }
  if (arities.length === 0) throw new Error("fn* requires an arity");
  return { name, arities };
}

function arityLabel(name) {
  return JSON.stringify(name ? name.name : "fn");
}

function compileFn(env, items) {
  const { name, arities } = parseFn(items);
  const fname = fresh(env, name ? name.name : "fn");
  return withLocals(env, () => {
    if (name) env.locals.at(-1).set(name.name, { js: fname });
    if (arities.length === 1) return compileArityFunction(env, fname, arities[0], name);
    const exact = [];
    const variadic = [];
    for (const arity of arities) {
      const parsed = parseParams(arity.params);
      if (parsed.rest) variadic.push(arity);
      else exact.push(arity);
    }
    if (variadic.length > 1) throw new Error("Only one variadic arity is allowed");
    const seen = new Set();
    for (const arity of exact) {
      const n = parseParams(arity.params).fixed.length;
      if (seen.has(n)) throw new Error("Duplicate arity: " + n);
      seen.add(n);
    }
    const branches = exact.map((arity) => compileArityBranch(env, arity, name, false));
    if (variadic.length) branches.push(compileArityBranch(env, variadic[0], name, true));
    return `(function ${fname}() {\n${branches.join("\n")}\nthrow new Error("Wrong number of args (" + arguments.length + ") passed to " + ${arityLabel(name)});\n})`;
  });
}

function compileFixedHeader(env, parsed, label, exact) {
  const names = [];
  const lines = [];
  if (exact) {
    lines.push(
      `if (arguments.length !== ${parsed.fixed.length}) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + ${label});`,
    );
  } else {
    lines.push(
      `if (arguments.length < ${parsed.fixed.length}) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + ${label});`,
    );
  }
  parsed.fixed.forEach((param, index) => {
    const js = fresh(env, param.name);
    env.locals.at(-1).set(param.name, { js });
    names.push(js);
    lines.push(`let ${js} = arguments[${index}];`);
  });
  if (parsed.rest) {
    const js = fresh(env, parsed.rest.name);
    env.locals.at(-1).set(parsed.rest.name, { js });
    names.push(js);
    lines.push(`let ${js} = ${R(env)}.seq(Array.prototype.slice.call(arguments, ${parsed.fixed.length}));`);
  }
  return { names, lines };
}

function compileArityFunction(env, fname, arity, name) {
  const parsed = parseParams(arity.params);
  const label = arityLabel(name);
  return withLocals(env, () => {
    if (!parsed.rest) {
      const params = parsed.fixed.map((param) => {
        const js = fresh(env, param.name);
        env.locals.at(-1).set(param.name, { js });
        return js;
      });
      env.loopStack.push({ params });
      try {
        const body = compileTailBody(env, arity.body);
        return `(function ${fname}(${params.join(", ")}) {\nif (arguments.length !== ${parsed.fixed.length}) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + ${label});\nwhile (true) {\n${body}\n}\n})`;
      } finally {
        env.loopStack.pop();
      }
    }
    const { names, lines } = compileFixedHeader(env, parsed, label, false);
    env.loopStack.push({ params: names });
    try {
      const body = compileTailBody(env, arity.body);
      return `(function ${fname}() {\n${lines.join("\n")}\nwhile (true) {\n${body}\n}\n})`;
    } finally {
      env.loopStack.pop();
    }
  });
}

function compileArityBranch(env, arity, name, variadic) {
  const parsed = parseParams(arity.params);
  const test = variadic
    ? `arguments.length >= ${parsed.fixed.length}`
    : `arguments.length === ${parsed.fixed.length}`;
  return withLocals(env, () => {
    const { names, lines } = compileFixedHeader(env, parsed, arityLabel(name), !variadic);
    env.loopStack.push({ params: names });
    try {
      const body = compileTailBody(env, arity.body);
      return `if (${test}) {\n${lines.join("\n")}\nwhile (true) {\n${body}\n}\n}`;
    } finally {
      env.loopStack.pop();
    }
  });
}

function isPrivate(sym) {
  const value = meta(sym);
  return value instanceof HashMap && value.get(keyword("private")) === true;
}

function emitVar(env, name, init, priv) {
  const key = `${env.ns}/${name}`;
  const existing = env.defs.get(key);
  let js;
  if (existing && existing.js && existing.unit === env.unit && !existing.macro) {
    js = existing.js;
    env.statements.push(`${js} = ${init};`);
  } else {
    js = fresh(env, name);
    env.statements.push(`var ${js} = ${init};`);
  }
  if (env.mode !== "module") env.statements.push(`vars[${JSON.stringify(key)}] = ${js};`);
  env.defs.set(key, {
    js,
    macro: false,
    private: !!priv,
    ns: env.ns,
    name,
    unit: env.unit,
    exportName: munge(name),
  });
  env.definedHere.push(key);
  return js;
}

function compileDef(env, items) {
  const nameSym = items[1];
  if (!(nameSym instanceof Sym) || nameSym.ns) throw new Error("def name must be a simple symbol");
  let initForm;
  if (items.length <= 2) initForm = null;
  else if (items.length === 3) initForm = items[2];
  else if (items.length === 4 && typeof items[2] === "string") initForm = items[3];
  else throw new Error("Too many arguments to def");
  const init = items.length <= 2 ? "null" : compileExpr(env, initForm);
  return emitVar(env, nameSym.name, init, isPrivate(nameSym));
}

function compileDefmacro(env, items) {
  const raw = items[1];
  if (!(raw instanceof Sym) || raw.ns) throw new Error("defmacro name must be a simple symbol");
  let i = 2;
  if (typeof items[i] === "string") i++;
  if (items[i] instanceof HashMap) i++;
  const fnForm = list(symbol("fn"), symbol(raw.name), ...items.slice(i));
  const previous = env.rtOverride;
  env.rtOverride = "rt";
  let fn;
  try {
    const js = compileExpr(env, fnForm);
    try {
      fn = new Function("rt", "vars", `return (${js});`)(runtime, env.vars);
    } catch (error) {
      throw new Error(`Failed to compile macro ${raw.name}: ${error.message}\n${js}`);
    }
  } finally {
    env.rtOverride = previous;
  }
  const key = `${env.ns}/${raw.name}`;
  // Builtins receive the whole call. User macros are parameter-bound like Clojure.
  env.macros.set(key, (form) => fn(...formsOf(form).slice(1)));
  env.defs.set(key, {
    js: null,
    macro: true,
    private: true,
    ns: env.ns,
    name: raw.name,
    unit: env.unit,
    exportName: munge(raw.name),
  });
  return "null";
}

function symNsName(sym) {
  if (!(sym instanceof Sym)) throw new Error("Namespace name must be a symbol, got " + prStr(sym));
  return sym.ns ? `${sym.ns}.${sym.name}` : sym.name;
}

function unquoteSpec(spec) {
  if (!isCallForm(spec)) return spec;
  const items = formsOf(spec);
  if (items[0] instanceof Sym && items[0].ns == null && items[0].name === "quote") return items[1];
  return spec;
}

function inferRoots(file, nsName) {
  if (!file || !nsName) return [];
  const abs = path.resolve(file);
  const relatives = nsCandidates(nsName).map((rel) => rel.split("/").join(path.sep));
  const roots = [];
  for (const rel of relatives) {
    if (abs.endsWith(rel)) roots.push(abs.slice(0, abs.length - rel.length));
  }
  return roots;
}

function nsCandidates(nsName) {
  const dotted = nsName.split(".").join("/");
  const underscored = nsName
    .split(".")
    .map((part) => part.replaceAll("-", "_"))
    .join("/");
  const names = underscored === dotted ? [dotted] : [dotted, underscored];
  const out = [];
  for (const name of names) out.push(name + ".cljs", name + ".cljc");
  return out;
}

function findNsFile(env, nsName) {
  for (const root of env.sourcePaths) {
    for (const rel of nsCandidates(nsName)) {
      const full = path.join(root, rel);
      if (fs.existsSync(full) && fs.statSync(full).isFile()) return full;
    }
  }
  return null;
}

function nsOutFile(outDir, nsName) {
  const rel = nsName
    .split(".")
    .map((part) => part.replaceAll("-", "_"))
    .join(path.sep);
  return path.join(outDir, rel + ".js");
}

function compileDependency(env, nsName) {
  if (builtinRuntimeNs(nsName)) return;
  if (env.compiledNs.has(nsName)) return;
  if (env.compiling.has(nsName)) throw new Error("Circular namespace dependency: " + nsName);
  const file = findNsFile(env, nsName);
  if (!file) throw new Error("Cannot find namespace " + nsName);
  const saved = {
    ns: env.ns,
    moduleNs: env.moduleNs,
    aliases: env.aliases,
    refers: env.refers,
    statements: env.statements,
    imports: env.imports,
    definedHere: env.definedHere,
    unit: env.unit,
    file: env.file,
    sourcePaths: env.sourcePaths,
    mode: env.mode,
    locs: env.locs,
    source: env.source,
    loc: env.loc,
    locForm: env.locForm,
  };
  env.compiling.add(nsName);
  env.locs = [];
  try {
    env.aliases = new Map();
    env.refers = defaultRefers();
    env.ns = nsName;
    env.moduleNs = nsName;
    env.unit = ++env.nextUnit;
    env.file = file;
    env.definedHere = [];
    env.imports = [];
    const childPaths = [...inferRoots(file, nsName), path.dirname(file), ...saved.sourcePaths];
    env.sourcePaths = [...new Set(childPaths.map((item) => path.resolve(item)))];
    const source = fs.readFileSync(file, "utf8");
    if (env.mode === "module") {
      if (!env.outDir) throw new Error("outDir is required to compile namespace " + nsName);
      env.statements = [];
      const last = compileProgram(env, source);
      if (last !== "null") env.statements.push(`${last};`);
      const outFile = nsOutFile(env.outDir, nsName);
      fs.mkdirSync(path.dirname(outFile), { recursive: true });
      writeModule(env, outFile);
      env.nsFiles.set(nsName, outFile);
    } else {
      const bucket = [];
      env.statements = bucket;
      const last = compileProgram(env, source);
      if (last !== "null") bucket.push(`${last};`);
      saved.statements.push(...bucket);
    }
    env.compiledNs.add(nsName);
  } finally {
    env.compiling.delete(nsName);
    env.ns = saved.ns;
    env.moduleNs = saved.moduleNs;
    env.aliases = saved.aliases;
    env.refers = saved.refers;
    env.statements = saved.statements;
    env.imports = saved.imports;
    env.definedHere = saved.definedHere;
    env.unit = saved.unit;
    env.file = saved.file;
    env.sourcePaths = saved.sourcePaths;
    env.mode = saved.mode;
    env.locs = saved.locs;
    env.source = saved.source;
    env.loc = saved.loc;
    env.locForm = saved.locForm;
  }
}

function loadRequire(env, rawSpec, referAllDefault) {
  const spec = unquoteSpec(rawSpec);
  let lib;
  let alias = null;
  const refer = [];
  let referAll = referAllDefault;
  if (spec instanceof Sym) lib = symNsName(spec);
  else if (spec instanceof Vector) {
    const parts = formsOf(spec);
    lib = symNsName(parts[0]);
    for (let i = 1; i < parts.length; i++) {
      const key = parts[i];
      if (!(key instanceof Keyword)) throw new Error("Bad require option: " + prStr(key));
      if (key.name === "as") {
        const aliasSym = parts[++i];
        if (!(aliasSym instanceof Sym)) throw new Error(":as expects a symbol");
        alias = aliasSym.name;
      } else if (key.name === "refer" || key.name === "refer-macros") {
        const names = parts[++i];
        if (names instanceof Keyword && names.name === "all") referAll = true;
        else {
          for (const item of formsOf(names)) {
            if (!(item instanceof Sym)) throw new Error(":refer expects symbols");
            refer.push(item.name);
          }
        }
      } else if (key.name === "include-macros") {
        i++;
      } else {
        throw new Error("Unsupported require option: " + key.name);
      }
    }
  } else {
    throw new Error("Bad require spec: " + prStr(spec));
  }
  compileDependency(env, lib);
  if (alias) env.aliases.set(alias, lib);
  if (referAll) {
    if (lib === "cljs.core" || lib === "clojure.core") {
      for (const name of Object.keys(CORE_FNS)) env.refers.set(name, { ns: "cljs.core", name });
    } else if (builtinRuntimeNs(lib) === "clojure_string") {
      for (const name of Object.keys(STRING_FNS)) env.refers.set(name, { ns: lib, name });
    } else if (builtinRuntimeNs(lib) === "clojure_set") {
      for (const name of Object.keys(SET_FNS)) env.refers.set(name, { ns: lib, name });
    } else {
      for (const def of env.defs.values()) {
        if (def.ns === lib && !def.private && !def.macro) env.refers.set(def.name, { ns: lib, name: def.name });
      }
      for (const key of env.macros.keys()) {
        if (key.startsWith(lib + "/")) env.refers.set(key.slice(lib.length + 1), { ns: lib, name: key.slice(lib.length + 1) });
      }
    }
  }
  for (const name of refer) env.refers.set(name, { ns: lib, name });
}

function applyReferClojure(env, args) {
  let only = null;
  const exclude = new Set();
  for (let i = 0; i < args.length; i++) {
    const key = args[i];
    if (!(key instanceof Keyword)) throw new Error("Bad refer-clojure clause");
    if (key.name === "exclude") for (const sym of formsOf(args[++i])) exclude.add(sym.name);
    else if (key.name === "only") only = formsOf(args[++i]).map((sym) => sym.name);
    else if (key.name === "rename") i++;
    else throw new Error("Unsupported refer-clojure option: " + key.name);
  }
  if (only) {
    for (const [name, ref] of [...env.refers.entries()]) {
      if (ref.ns === "cljs.core" || ref.ns === "clojure.core") env.refers.delete(name);
    }
    for (const name of only) env.refers.set(name, { ns: "cljs.core", name });
  }
  for (const name of exclude) {
    const ref = env.refers.get(name);
    if (ref && (ref.ns === "cljs.core" || ref.ns === "clojure.core")) env.refers.delete(name);
  }
}

function compileNs(env, items) {
  let i = 1;
  env.ns = symNsName(items[i++]);
  env.moduleNs = env.ns;
  env.aliases = new Map();
  env.refers = defaultRefers();
  for (const root of inferRoots(env.file, env.ns)) {
    const resolved = path.resolve(root);
    if (!env.sourcePaths.includes(resolved)) env.sourcePaths.unshift(resolved);
  }
  if (typeof items[i] === "string") i++;
  if (items[i] instanceof HashMap) i++;
  for (; i < items.length; i++) {
    const clause = unquoteSpec(items[i]);
    const parts = formsOf(clause);
    const head = parts[0];
    if (!(head instanceof Keyword)) throw new Error("ns clause must start with a keyword");
    if (head.name === "require" || head.name === "require-macros") {
      for (const spec of parts.slice(1)) loadRequire(env, spec, false);
    } else if (head.name === "use") {
      for (const spec of parts.slice(1)) loadRequire(env, spec, true);
    } else if (head.name === "refer-clojure") {
      applyReferClojure(env, parts.slice(1));
    } else if (head.name === "import") {
      // JavaScript globals are named with js/. :import is accepted and ignored.
    } else {
      throw new Error("Unsupported ns clause: " + head.name);
    }
  }
}

function compileDotMethod(env, member, args) {
  if (!member) throw new Error("Missing method name");
  if (args.length === 0) throw new Error("Missing object in call of ." + member);
  const obj = compileExpr(env, args[0]);
  if (member.startsWith("-")) {
    if (args.length !== 1) throw new Error("Property access takes one object");
    return memberExpr(obj, member.slice(1), null);
  }
  return memberExpr(obj, member, args.slice(1).map((arg) => compileExpr(env, arg)));
}

function compileDot(env, items) {
  if (items.length < 3) throw new Error(". requires an object and a member");
  const obj = compileExpr(env, items[1]);
  const member = items[2];
  if (member instanceof Sym) {
    if (member.name.startsWith("-")) return memberExpr(obj, member.name.slice(1), null);
    return memberExpr(obj, member.name, items.slice(3).map((arg) => compileExpr(env, arg)));
  }
  if (isCallForm(member)) {
    const parts = formsOf(member);
    if (!(parts[0] instanceof Sym)) throw new Error(". member must be a symbol");
    const args = [...parts.slice(1), ...items.slice(3)].map((arg) => compileExpr(env, arg));
    return memberExpr(obj, parts[0].name, args);
  }
  throw new Error(". member must be a symbol");
}

function compileNew(env, items) {
  if (items.length < 2) throw new Error("new requires a constructor");
  let ctor;
  const klass = items[1];
  if (klass instanceof Sym && klass.ns === "js") {
    ctor = klass.name.replace(/\.$/, "");
    if (!isJsPath(ctor)) throw new Error("Invalid JavaScript constructor: js/" + klass.name);
  } else if (klass instanceof Sym) ctor = resolveSymbol(env, klass).expr;
  else ctor = compileExpr(env, klass);
  const args = items.slice(2).map((arg) => compileExpr(env, arg));
  return `new ${wrapExpr(ctor)}(${args.join(", ")})`;
}

function assignTarget(env, form) {
  if (form instanceof Sym) {
    if (form.ns == null && lookupLocal(env, form.name)) throw new Error("set! of a local is not supported");
    if (form.ns === "js") {
      if (!isJsPath(form.name)) throw new Error("Invalid JavaScript assignment: js/" + form.name);
      return form.name;
    }
    throw new Error("set! target must be a JavaScript property");
  }
  if (!isCallForm(form)) throw new Error("set! target must be a JavaScript property");
  const items = formsOf(form);
  const head = items[0];
  if (head instanceof Sym && head.ns == null && head.name.startsWith(".-")) {
    return memberExpr(compileExpr(env, items[1]), head.name.slice(2), null);
  }
  if (head instanceof Sym && head.name === ".") {
    const member = items[2];
    if (!(member instanceof Sym)) throw new Error("set! member must be a symbol");
    const prop = member.name.startsWith("-") ? member.name.slice(1) : member.name;
    return memberExpr(compileExpr(env, items[1]), prop, null);
  }
  throw new Error("set! target must be a JavaScript property");
}

function compileSet(env, items) {
  if (items.length !== 3) throw new Error("set! requires a target and a value");
  return `(${assignTarget(env, items[1])} = ${compileExpr(env, items[2])})`;
}

function compileTry(env, items) {
  const body = [];
  const catches = [];
  let fin = null;
  for (const item of items.slice(1)) {
    if (isSpecialCall(item, "catch")) catches.push(item);
    else if (isSpecialCall(item, "finally")) {
      if (fin) throw new Error("try allows only one finally");
      fin = item;
    } else body.push(item);
  }
  if (catches.length === 0 && !fin) return compileBodyExpr(env, body);
  const ex = fresh(env, "e");
  const bodyExpr = compileBodyExpr(env, body);
  let catchText = "";
  if (catches.length) {
    const lines = [];
    for (const clause of catches) {
      const parts = formsOf(clause);
      const type = catchType(env, parts[1]);
      const binding = parts[2];
      if (!(binding instanceof Sym) || binding.ns) throw new Error("catch binding must be a simple symbol");
      const local = fresh(env, binding.name);
      const inner = withLocals(env, () => {
        env.locals.at(-1).set(binding.name, { js: local });
        return compileBodyExpr(env, parts.slice(3));
      });
      lines.push(`if (${ex} instanceof ${type}) {\nconst ${local} = ${ex};\nreturn ${inner};\n}`);
    }
    lines.push(`throw ${ex};`);
    catchText = ` catch (${ex}) {\n${lines.join("\n")}\n}`;
  }
  let finText = "";
  if (fin) {
    const parts = formsOf(fin).slice(1);
    finText = ` finally {\n${parts.map((part) => `${compileExpr(env, part)};`).join("\n")}\n}`;
  }
  return `(() => {\ntry {\nreturn ${bodyExpr};\n}${catchText}${finText}\n})()`;
}

function catchType(env, form) {
  if (form instanceof Sym && form.ns === "js") {
    const name = form.name.replace(/\.$/, "");
    if (!isJsPath(name)) throw new Error("Invalid catch type: js/" + form.name);
    return name;
  }
  if (form instanceof Sym && form.ns == null && isJsPath(form.name)) return form.name;
  if (form instanceof Sym) return resolveSymbol(env, form).expr;
  throw new Error("catch type must be a class");
}

function compileTopForm(env, form) {
  const raw = realize(form);
  return withLoc(env, raw, () => {
    const expanded = macroexpand(env, raw);
    if (isSpecialCall(expanded, "do")) {
      const items = formsOf(expanded).slice(1);
      if (items.length === 0) return "null";
      let expr = "null";
      for (let i = 0; i < items.length; i++) {
        expr = compileTopForm(env, items[i]);
        if (i < items.length - 1) env.statements.push(`${expr};`);
      }
      return expr;
    }
    if (isSpecialCall(expanded, "def")) return compileDef(env, formsOf(expanded));
    if (isSpecialCall(expanded, "defmacro")) return compileDefmacro(env, formsOf(expanded));
    if (isSpecialCall(expanded, "ns")) {
      compileNs(env, formsOf(expanded));
      return "null";
    }
    return compileExpr(env, expanded);
  });
}

function compileProgram(env, source) {
  env.source = String(source);
  const reader = new Reader(env.source, env);
  let pending = "null";
  let seen = false;
  for (;;) {
    const form = reader.read();
    if (form === EOF) break;
    if (seen) env.statements.push(`${pending};`);
    pending = compileTopForm(env, form);
    seen = true;
  }
  return pending;
}

function relImport(fromFile, toFile) {
  let rel = path.relative(path.dirname(fromFile), toFile);
  if (!rel.startsWith(".")) rel = "./" + rel;
  return rel.split(path.sep).join("/");
}

function emitExports(env) {
  const seen = new Set();
  const specs = [];
  for (const key of env.definedHere) {
    const def = env.defs.get(key);
    if (!def || def.private || def.macro || !def.js || seen.has(def.js)) continue;
    seen.add(def.js);
    specs.push(`${def.js} as ${def.exportName}`);
  }
  return specs;
}

const VLQ = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

function encodeVlq(value) {
  let vlq = value < 0 ? (-value << 1) | 1 : value << 1;
  let out = "";
  do {
    let digit = vlq & 31;
    vlq >>>= 5;
    if (vlq > 0) digit |= 32;
    out += VLQ[digit];
  } while (vlq > 0);
  return out;
}

function decodeMarkers(raw, locs) {
  const parts = [];
  const byLine = [];
  let line = 0;
  let col = 0;
  for (let i = 0; i < raw.length; ) {
    if (raw.charCodeAt(i) === 0xe000) {
      const end = raw.indexOf("\uE001", i);
      if (end < 0) break;
      const loc = locs[Number(raw.slice(i + 1, end))];
      if (loc) {
        if (!byLine[line]) byLine[line] = new Map();
        byLine[line].set(col, { line: loc.line - 1, column: Math.max(0, loc.column - 1) });
      }
      i = end + 1;
      continue;
    }
    const ch = raw[i++];
    parts.push(ch);
    if (ch === "\n") {
      line++;
      col = 0;
    } else {
      col++;
    }
  }
  return { code: parts.join(""), byLine };
}

function encodeMappings(byLine) {
  let srcLine = 0;
  let srcCol = 0;
  const lines = [];
  for (let i = 0; i < byLine.length; i++) {
    const segs = byLine[i] ? [...byLine[i].entries()].sort((a, b) => a[0] - b[0]) : [];
    let genCol = 0;
    const parts = [];
    for (const [col, loc] of segs) {
      parts.push(encodeVlq(col - genCol) + encodeVlq(0) + encodeVlq(loc.line - srcLine) + encodeVlq(loc.column - srcCol));
      genCol = col;
      srcLine = loc.line;
      srcCol = loc.column;
    }
    lines.push(parts.join(","));
  }
  while (lines.length > 0 && lines[lines.length - 1] === "") lines.pop();
  return lines.join(";");
}

function emitModule(env, outFile) {
  const lines = [`import * as $$RT from ${JSON.stringify(relImport(outFile, RUNTIME_FILE))};`];
  for (const dep of env.imports) {
    lines.push(`import * as ${dep.local} from ${JSON.stringify(relImport(outFile, dep.file))};`);
  }
  lines.push(...env.statements);
  const specs = emitExports(env);
  if (specs.length) lines.push(`export { ${specs.join(", ")} };`);
  const raw = lines.join("\n") + "\n";
  const decoded = decodeMarkers(raw, env.locs);
  let mappings = "";
  if (env.file && decoded.byLine.length) mappings = encodeMappings(decoded.byLine);
  if (!env.file || !mappings) return { code: decoded.code, map: null };
  let rel = path.relative(path.dirname(outFile), env.file);
  rel = rel.split(path.sep).join("/");
  const map = {
    version: 3,
    file: path.basename(outFile),
    sources: [rel],
    sourcesContent: [env.source ?? ""],
    names: [],
    mappings,
  };
  return { code: decoded.code + `//# sourceMappingURL=${path.basename(outFile)}.map\n`, map };
}

function writeModule(env, outFile) {
  const emitted = emitModule(env, outFile);
  fs.writeFileSync(outFile, emitted.code);
  if (emitted.map) fs.writeFileSync(outFile + ".map", JSON.stringify(emitted.map));
  return emitted;
}

export function execute(source, options = {}) {
  const env = options.env || createEnv({ mode: "eval", ...options });
  // A new unit keeps this snippet's locals distinct from defs compiled earlier.
  env.unit = ++env.nextUnit;
  const snap = snapshotEnv(env);
  const start = env.statements.length;
  let last;
  try {
    last = compileProgram(env, source);
  } catch (error) {
    restoreEnv(env, snap);
    throw error;
  }
  const code = `${env.statements.slice(start).join("\n")}\nreturn ${last};`;
  let fn;
  try {
    fn = new Function("rt", "vars", code);
  } catch (error) {
    restoreEnv(env, snap);
    throw new Error(error.message + "\n--- generated ---\n" + code);
  }
  return fn(runtime, env.vars);
}

export function transpile(source, options = {}) {
  const outputFile = options.outputFile || path.join(options.outDir || "out", "program.js");
  const outDir = options.outDir || path.dirname(outputFile);
  const sourcePaths = options.sourcePaths ? [...options.sourcePaths] : [process.cwd()];
  if (options.file) sourcePaths.unshift(path.dirname(path.resolve(options.file)));
  const env = createEnv({
    mode: "module",
    outDir,
    file: options.file || null,
    sourcePaths,
  });
  const snap = snapshotEnv(env);
  let last;
  try {
    last = compileProgram(env, source);
  } catch (error) {
    restoreEnv(env, snap);
    throw error;
  }
  if (last !== "null") env.statements.push(`${last};`);
  const emitted = emitModule(env, outputFile);
  return { code: emitted.code, map: emitted.map, ns: env.ns, outputFile };
}

export function compileFile(inputFile, outputFile, options = {}) {
  const source = fs.readFileSync(inputFile, "utf8");
  const outDir = options.outDir || path.dirname(outputFile);
  const result = transpile(source, {
    ...options,
    file: inputFile,
    outputFile,
    outDir,
    sourcePaths: options.sourcePaths || [process.cwd()],
  });
  fs.mkdirSync(path.dirname(outputFile), { recursive: true });
  fs.writeFileSync(outputFile, result.code);
  if (result.map) fs.writeFileSync(outputFile + ".map", JSON.stringify(result.map));
  return result;
}
