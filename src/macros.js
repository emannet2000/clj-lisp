// Built-in macros. They receive the whole call form and return a new form.
import {
  Cons,
  HashMap,
  Sym,
  hashMap,
  isKeyword,
  isList,
  isMap,
  isSymbol,
  isVector,
  keyword,
  list,
  meta,
  prStr,
  symbol,
  toArray,
  vector,
  withMeta,
} from "./data.js";

let gid = 0;
function gensym(prefix = "G__") {
  gid += 1;
  return symbol(prefix + gid);
}

function arr(form) {
  return toArray(form);
}

function sym(name, ns = null) {
  return ns ? symbol(ns, name) : symbol(name);
}

export function destructure(bindings) {
  const pairs = arr(bindings);
  if (pairs.length % 2 !== 0) {
    throw new Error("Binding vector requires an even number of forms");
  }
  const out = [];
  for (let i = 0; i < pairs.length; i += 2) pb(out, pairs[i], pairs[i + 1]);
  return out;
}

function pb(out, bind, val) {
  if (isSymbol(bind)) {
    out.push(bind, val);
    return;
  }
  if (isVector(bind)) {
    pvec(out, bind, val);
    return;
  }
  if (bind instanceof HashMap) {
    pmap(out, bind, val);
    return;
  }
  throw new Error("Unsupported binding form: " + prStr(bind));
}

function pvec(out, bind, val) {
  const gvec = gensym("vec__");
  out.push(gvec, val);
  const items = arr(bind);
  let n = 0;
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (isKeyword(item) && item.ns == null && item.name === "as") {
      pb(out, items[++i], gvec);
      continue;
    }
    if (isSymbol(item) && item.ns == null && item.name === "&") {
      pb(out, items[++i], list(sym("nthrest"), gvec, n));
      continue;
    }
    pb(out, item, list(sym("nth"), gvec, n, null));
    n++;
  }
}

function pmap(out, bind, val) {
  const gmap = gensym("map__");
  out.push(gmap, val);
  if (bind.has(keyword("as"))) pb(out, bind.get(keyword("as")), gmap);
  const defaults = bind.has(keyword("or")) ? bind.get(keyword("or")) : null;
  for (const [key, value] of bind.entries()) {
    if (isKeyword(key) && key.ns == null && (key.name === "as" || key.name === "or")) continue;
    if (isKeyword(key) && key.name === "keys") {
      for (const ident of arr(value)) bindKey(out, gmap, localName(ident), lookupKey(key, ident), defaults);
      continue;
    }
    if (isKeyword(key) && key.name === "strs") {
      for (const ident of arr(value)) bindKey(out, gmap, localName(ident), ident.name, defaults);
      continue;
    }
    if (isKeyword(key) && key.name === "syms") {
      for (const ident of arr(value)) {
        bindKey(out, gmap, localName(ident), list(sym("quote"), sym(ident.name, ident.ns)), defaults);
      }
      continue;
    }
    bindKey(out, gmap, key, value, defaults);
  }
}

function bindKey(out, gmap, local, keyForm, defaults) {
  const init =
    defaults instanceof HashMap && isSymbol(local) && defaults.has(local)
      ? list(sym("get"), gmap, keyForm, defaults.get(local))
      : list(sym("get"), gmap, keyForm);
  pb(out, local, init);
}

function localName(ident) {
  if (isSymbol(ident) || isKeyword(ident)) return sym(ident.name);
  throw new Error("Bad :keys/:strs/:syms entry: " + prStr(ident));
}

function lookupKey(keysKw, ident) {
  if (isKeyword(ident)) return keyword(ident.ns, ident.name);
  const ns = keysKw.ns || ident.ns || null;
  return keyword(ns, ident.name);
}

function fnParams(paramsVec) {
  const items = arr(paramsVec);
  let complex = false;
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (isSymbol(item) && item.ns == null && item.name === "&") {
      i++;
      if (items[i] && !isSymbol(items[i])) complex = true;
      continue;
    }
    if (!isSymbol(item)) complex = true;
  }
  if (!complex) return { params: paramsVec, prelude: null };
  const params = [];
  const prelude = [];
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (isSymbol(item) && item.ns == null && item.name === "&") {
      params.push(item);
      const rest = items[++i];
      if (isSymbol(rest)) params.push(rest);
      else {
        const g = gensym("rest__");
        params.push(g);
        prelude.push(...destructure(vector(rest, g)));
      }
      continue;
    }
    if (isSymbol(item)) params.push(item);
    else {
      const g = gensym("p__");
      params.push(g);
      prelude.push(...destructure(vector(item, g)));
    }
  }
  return { params: vector(...params), prelude };
}

function withPrelude(body, prelude) {
  if (!prelude || prelude.length === 0) return body;
  return [list(sym("let*"), vector(...prelude), ...(body.length ? body : [null]))];
}

function fnMacro(form) {
  const items = arr(form);
  let i = 1;
  let name = null;
  if (isSymbol(items[i])) {
    name = items[i];
    i++;
  }
  if (isVector(items[i])) {
    const { params, prelude } = fnParams(items[i]);
    const body = withPrelude(items.slice(i + 1), prelude);
    return name ? list(sym("fn*"), name, params, ...body) : list(sym("fn*"), params, ...body);
  }
  const clauses = [];
  for (; i < items.length; i++) {
    const clause = arr(items[i]);
    if (!isVector(clause[0])) throw new Error("fn arity must start with a vector");
    const { params, prelude } = fnParams(clause[0]);
    const body = withPrelude(clause.slice(1), prelude);
    clauses.push(list(params, ...body));
  }
  return name ? list(sym("fn*"), name, ...clauses) : list(sym("fn*"), ...clauses);
}

function defnMacro(form, priv = false) {
  const items = arr(form);
  const rawName = items[1];
  if (!isSymbol(rawName)) throw new Error("defn name must be a symbol");
  let i = 2;
  let doc = null;
  if (typeof items[i] === "string") doc = items[i++];
  let attrs = null;
  if (items[i] instanceof HashMap) attrs = items[i++];
  let metaMap = meta(rawName);
  if (!(metaMap instanceof HashMap)) metaMap = null;
  const merge = (key, value) => {
    metaMap = metaMap ? metaMap.assoc(key, value) : hashMap(key, value);
  };
  if (doc != null) merge(keyword("doc"), doc);
  if (attrs) for (const [k, v] of attrs.entries()) merge(k, v);
  if (priv) merge(keyword("private"), true);
  const name = metaMap ? withMeta(rawName, metaMap) : rawName;
  const plain = sym(rawName.name, rawName.ns);
  return list(sym("def"), name, list(sym("fn"), plain, ...items.slice(i)));
}

function letMacro(form) {
  const items = arr(form);
  if (!isVector(items[1])) throw new Error("let requires a vector for its binding");
  return list(sym("let*"), vector(...destructure(items[1])), ...items.slice(2));
}

function loopMacro(form) {
  const items = arr(form);
  const bindings = items[1];
  if (!isVector(bindings)) throw new Error("loop requires a vector for its binding");
  const pairs = arr(bindings);
  if (pairs.length % 2 !== 0) throw new Error("loop requires an even number of forms in binding vector");
  const bs = [];
  const vs = [];
  for (let i = 0; i < pairs.length; i += 2) {
    bs.push(pairs[i]);
    vs.push(pairs[i + 1]);
  }
  if (bs.every((b) => isSymbol(b))) return list(sym("loop*"), bindings, ...items.slice(2));
  const gs = bs.map((b) => (isSymbol(b) ? b : gensym("loop__")));
  const outer = [];
  for (let i = 0; i < bs.length; i++) {
    if (isSymbol(bs[i])) outer.push(gs[i], vs[i]);
    else outer.push(gs[i], vs[i], bs[i], gs[i]);
  }
  const loopBinds = [];
  for (const g of gs) loopBinds.push(g, g);
  const inner = [];
  for (let i = 0; i < bs.length; i++) inner.push(bs[i], gs[i]);
  return list(
    sym("let"),
    vector(...outer),
    list(sym("loop*"), vector(...loopBinds), list(sym("let"), vector(...inner), ...items.slice(2))),
  );
}

function whenMacro(form) {
  const items = arr(form);
  return list(sym("if"), items[1], list(sym("do"), ...items.slice(2)));
}
function whenNotMacro(form) {
  const items = arr(form);
  return list(sym("if"), items[1], null, list(sym("do"), ...items.slice(2)));
}
function ifNotMacro(form) {
  const items = arr(form);
  return list(sym("if"), items[1], items[3] === undefined ? null : items[3], items[2]);
}
function condMacro(form) {
  const items = arr(form).slice(1);
  if (items.length === 0) return null;
  if (items.length === 1) throw new Error("cond requires an even number of forms");
  return list(sym("if"), items[0], items[1], condMacro(list(sym("cond"), ...items.slice(2))));
}
function andMacro(form) {
  const items = arr(form).slice(1);
  if (items.length === 0) return true;
  if (items.length === 1) return items[0];
  const g = gensym("and__");
  return list(sym("let*"), vector(g, items[0]), list(sym("if"), g, andMacro(list(sym("and"), ...items.slice(1))), g));
}
function orMacro(form) {
  const items = arr(form).slice(1);
  if (items.length === 0) return null;
  if (items.length === 1) return items[0];
  const g = gensym("or__");
  return list(sym("let*"), vector(g, items[0]), list(sym("if"), g, g, orMacro(list(sym("or"), ...items.slice(1)))));
}

function insertThread(step, value, last) {
  // A call is opened and the value is inserted. Anything else, including a
  // keyword, becomes a one-argument call: :a turns into (:a x).
  if ((isList(step) && step.count > 0) || step instanceof Cons) {
    const parts = arr(step);
    return last ? list(...parts, value) : list(parts[0], value, ...parts.slice(1));
  }
  return list(step, value);
}
function threadMacro(form, last) {
  const items = arr(form);
  let current = items[1];
  for (const step of items.slice(2)) current = insertThread(step, current, last);
  return current === undefined ? null : current;
}
function someThread(form, last) {
  const items = arr(form);
  const steps = items.slice(1);
  if (steps.length === 0) return null;
  if (steps.length === 1) return steps[0];
  const g = gensym("thread__");
  const threaded = insertThread(steps[1], g, last);
  return list(
    sym("let*"),
    vector(g, steps[0]),
    list(sym("if"), list(sym("nil?"), g), null, someThread(list(items[0], threaded, ...steps.slice(2)), last)),
  );
}
function asMacro(form) {
  const items = arr(form);
  let current = items[1];
  const name = items[2];
  for (const step of items.slice(3)) current = list(sym("let*"), vector(name, current), step);
  return current;
}
function condThread(form, last) {
  const items = arr(form);
  const clauses = items.slice(2);
  if (clauses.length % 2 !== 0) throw new Error("cond-> requires an even number of clause forms");
  const g = gensym("cond__");
  let result = g;
  for (let i = clauses.length - 2; i >= 0; i -= 2) {
    const threaded = insertThread(clauses[i + 1], g, last);
    // A false test skips that step and still runs the later steps.
    result = list(sym("let*"), vector(g, list(sym("if"), clauses[i], threaded, g)), result);
  }
  return list(sym("let*"), vector(g, items[1]), result);
}

function ifLetMacro(form, some) {
  const items = arr(form);
  const binds = arr(items[1]);
  if (binds.length !== 2) throw new Error("if-let requires one binding pair");
  const name = binds[0];
  const test = some ? list(sym("some?"), name) : name;
  return list(sym("let"), vector(name, binds[1]), list(sym("if"), test, items[2], items[3] === undefined ? null : items[3]));
}
function whenLetMacro(form, some) {
  const items = arr(form);
  const binds = arr(items[1]);
  if (binds.length !== 2) throw new Error("when-let requires one binding pair");
  const name = binds[0];
  const test = some ? list(sym("some?"), name) : name;
  return list(sym("let"), vector(name, binds[1]), list(sym("when"), test, ...items.slice(2)));
}

function commentMacro() {
  return null;
}
function dotoMacro(form) {
  const items = arr(form);
  const g = gensym("doto__");
  const steps = items.slice(2).map((step) => insertThread(step, g, false));
  return list(sym("let*"), vector(g, items[1]), ...steps, g);
}
function dotDotMacro(form) {
  const items = arr(form);
  let current = items[1];
  for (const step of items.slice(2)) {
    if (isList(step)) {
      const parts = arr(step);
      current = list(sym("."), current, parts[0], ...parts.slice(1));
    } else if (isSymbol(step)) {
      current = list(sym("."), current, sym("-" + step.name));
    } else throw new Error(".. expects a member name or call");
  }
  return current;
}
function timeMacro(form) {
  const expr = arr(form)[1];
  const t = gensym("t__");
  const v = gensym("v__");
  return list(
    sym("let*"),
    vector(t, list(sym("Date.now", "js"))),
    list(
      sym("let*"),
      vector(v, expr),
      list(sym("println"), "Elapsed:", list(sym("-"), list(sym("Date.now", "js")), t), "ms"),
      v,
    ),
  );
}
function assertMacro(form) {
  const items = arr(form);
  const message =
    items[2] === undefined
      ? list(sym("str"), "Assert failed: ", list(sym("pr-str"), list(sym("quote"), items[1])))
      : items[2];
  return list(sym("if"), items[1], null, list(sym("throw"), list(sym("new"), sym("Error", "js"), message)));
}
function delayMacro(form) {
  const body = arr(form).slice(1);
  return list(sym("delay*"), list(sym("fn*"), vector(), ...(body.length ? body : [null])));
}
function lazySeqMacro(form) {
  const body = arr(form).slice(1);
  return list(sym("lazy-seq*"), list(sym("fn*"), vector(), ...(body.length ? body : [null])));
}
function declareMacro(form) {
  return list(sym("do"), ...arr(form).slice(1).map((name) => list(sym("def"), name)));
}
function dotimesMacro(form) {
  const items = arr(form);
  const binding = arr(items[1]);
  const limit = gensym("n__");
  return list(
    sym("let*"),
    vector(limit, binding[1]),
    list(
      sym("loop*"),
      vector(binding[0], 0),
      list(
        sym("if"),
        list(sym("<"), binding[0], limit),
        list(sym("do"), ...items.slice(2), list(sym("recur"), list(sym("inc"), binding[0]))),
        null,
      ),
    ),
  );
}

function parseFor(items) {
  const raw = [];
  for (let i = 0; i < items.length; i += 2) {
    const left = items[i];
    if (isKeyword(left) && left.ns == null && (left.name === "let" || left.name === "when" || left.name === "while")) {
      raw.push({ mod: left.name, expr: items[i + 1] });
    } else raw.push({ bind: left, expr: items[i + 1] });
  }
  const binds = [];
  for (const clause of raw) {
    if (!clause.mod) {
      binds.push({ bind: clause.bind, expr: clause.expr, lets: null, when: null, while: null });
      continue;
    }
    const prev = binds[binds.length - 1];
    if (!prev) throw new Error("for modifier without a binding");
    if (clause.mod === "let") prev.lets = clause.expr;
    else if (clause.mod === "when") prev.when = prev.when ? list(sym("and"), prev.when, clause.expr) : clause.expr;
    else prev.while = clause.expr;
  }
  return binds;
}
function expandFor(clauses, body) {
  if (clauses.length === 0) return list(sym("list"), list(sym("do"), ...(body.length ? body : [null])));
  const clause = clauses[0];
  let inner = expandFor(clauses.slice(1), body);
  if (clause.lets) inner = list(sym("let"), clause.lets, inner);
  if (clause.when) inner = list(sym("if"), clause.when, inner, list(sym("list")));
  let coll = clause.expr;
  if (clause.while) coll = list(sym("take-while"), list(sym("fn"), vector(clause.bind), clause.while), coll);
  return list(sym("mapcat"), list(sym("fn"), vector(clause.bind), inner), coll);
}
function forMacro(form) {
  const items = arr(form);
  return expandFor(parseFor(arr(items[1])), items.slice(2));
}
function doseqMacro(form) {
  const items = arr(form);
  return list(sym("dorun"), list(sym("for"), items[1], ...items.slice(2)));
}
function whenFirstMacro(form) {
  const items = arr(form);
  const binds = arr(items[1]);
  const g = gensym("xs__");
  return list(
    sym("let*"),
    vector(g, binds[1]),
    list(sym("when"), list(sym("seq"), g), list(sym("let"), vector(binds[0], list(sym("first"), g)), ...items.slice(2))),
  );
}
function caseMacro(form) {
  const items = arr(form);
  const clauses = items.slice(2);
  let fallback = null;
  if (clauses.length % 2 === 1) fallback = clauses.pop();
  const g = gensym("case__");
  let chain = fallback;
  for (let i = clauses.length - 2; i >= 0; i -= 2) {
    const test = clauses[i];
    const tests = isList(test) ? arr(test) : [test];
    let cond = null;
    for (const option of tests) {
      const check = list(sym("="), g, list(sym("quote"), option));
      cond = cond == null ? check : list(sym("or"), cond, check);
    }
    chain = list(sym("if"), cond, clauses[i + 1], chain);
  }
  return list(sym("let*"), vector(g, items[1]), chain);
}
function condpMacro(form) {
  const items = arr(form);
  const pred = items[1];
  const expr = items[2];
  const clauses = items.slice(3);
  const parsed = [];
  for (let i = 0; i < clauses.length; ) {
    if (i === clauses.length - 1) {
      parsed.push({ fallback: clauses[i] });
      break;
    }
    if (isKeyword(clauses[i + 1]) && clauses[i + 1].ns == null && clauses[i + 1].name === ">>") {
      parsed.push({ test: clauses[i], fn: clauses[i + 2], arrow: true });
      i += 3;
    } else {
      parsed.push({ test: clauses[i], result: clauses[i + 1] });
      i += 2;
    }
  }
  const e = gensym("expr__");
  let chain = null;
  for (let i = parsed.length - 1; i >= 0; i--) {
    const clause = parsed[i];
    if (clause.fallback !== undefined && i === parsed.length - 1) {
      chain = clause.fallback;
      continue;
    }
    const g = gensym("pred__");
    const result = clause.arrow ? list(clause.fn, g) : clause.result;
    const step = list(sym("let*"), vector(g, list(pred, clause.test, e)), list(sym("if"), g, result, chain));
    chain = step;
  }
  return list(sym("let*"), vector(e, expr), chain);
}

export function builtinMacros() {
  return new Map([
    ["defn", (form) => defnMacro(form, false)],
    ["defn-", (form) => defnMacro(form, true)],
    ["fn", fnMacro],
    ["let", letMacro],
    ["loop", loopMacro],
    ["when", whenMacro],
    ["when-not", whenNotMacro],
    ["when-let", (form) => whenLetMacro(form, false)],
    ["when-some", (form) => whenLetMacro(form, true)],
    ["when-first", whenFirstMacro],
    ["if-not", ifNotMacro],
    ["if-let", (form) => ifLetMacro(form, false)],
    ["if-some", (form) => ifLetMacro(form, true)],
    ["cond", condMacro],
    ["condp", condpMacro],
    ["case", caseMacro],
    ["and", andMacro],
    ["or", orMacro],
    ["->", (form) => threadMacro(form, false)],
    ["->>", (form) => threadMacro(form, true)],
    ["some->", (form) => someThread(form, false)],
    ["some->>", (form) => someThread(form, true)],
    ["as->", asMacro],
    ["cond->", (form) => condThread(form, false)],
    ["cond->>", (form) => condThread(form, true)],
    ["comment", commentMacro],
    ["doto", dotoMacro],
    ["..", dotDotMacro],
    ["time", timeMacro],
    ["assert", assertMacro],
    ["delay", delayMacro],
    ["for", forMacro],
    ["doseq", doseqMacro],
    ["dotimes", dotimesMacro],
    ["declare", declareMacro],
    ["lazy-seq", lazySeqMacro],
  ]);
}
