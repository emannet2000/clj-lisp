import * as $$RT from "../src/runtime.js";
import * as clj_lisp_util_138 from "./util.js";
null;
var gid_76 = $$RT.atom(0);
gid_76;
var gensym_id_77 = null;
gensym_id_77;
var sym_named_78 = null;
sym_named_78;
var sym_named_kw_79 = null;
sym_named_kw_79;
var simple_kw_QMARK__80 = null;
simple_kw_QMARK__80;
var destructure_81 = null;
destructure_81;
var pb_82 = null;
pb_82;
var pvec_83 = null;
pvec_83;
var pmap_84 = null;
pmap_84;
var bind_key_85 = null;
bind_key_85;
var local_sym_86 = null;
local_sym_86;
var lookup_key_87 = null;
lookup_key_87;
var fn_params_88 = null;
fn_params_88;
var with_prelude_89 = null;
with_prelude_89;
var fn_macro_90 = null;
fn_macro_90;
var defn_macro_91 = null;
defn_macro_91;
var let_macro_92 = null;
let_macro_92;
var loop_macro_93 = null;
loop_macro_93;
var when_macro_94 = null;
when_macro_94;
var when_not_macro_95 = null;
when_not_macro_95;
var if_not_macro_96 = null;
if_not_macro_96;
var cond_macro_97 = null;
cond_macro_97;
var and_macro_98 = null;
and_macro_98;
var or_macro_99 = null;
or_macro_99;
var threadable_call_QMARK__100 = null;
threadable_call_QMARK__100;
var insert_thread_101 = null;
insert_thread_101;
var thread_macro_102 = null;
thread_macro_102;
var some_thread_103 = null;
some_thread_103;
var as_macro_104 = null;
as_macro_104;
var cond_thread_105 = null;
cond_thread_105;
var if_let_macro_106 = null;
if_let_macro_106;
var when_let_macro_107 = null;
when_let_macro_107;
var comment_macro_108 = null;
comment_macro_108;
var doto_macro_109 = null;
doto_macro_109;
var dot_dot_macro_110 = null;
dot_dot_macro_110;
var time_macro_111 = null;
time_macro_111;
var assert_macro_112 = null;
assert_macro_112;
var delay_macro_113 = null;
delay_macro_113;
var lazy_seq_macro_114 = null;
lazy_seq_macro_114;
var declare_macro_115 = null;
declare_macro_115;
var dotimes_macro_116 = null;
dotimes_macro_116;
var parse_for_117 = null;
parse_for_117;
var expand_for_118 = null;
expand_for_118;
var for_macro_119 = null;
for_macro_119;
var doseq_macro_120 = null;
doseq_macro_120;
var when_first_macro_121 = null;
when_first_macro_121;
var case_macro_122 = null;
case_macro_122;
var condp_macro_123 = null;
condp_macro_123;
var builtin_macros_124 = null;
builtin_macros_124;
gensym_id_77 = (function gensym_id_125() {
if (arguments.length === 0) {
if (arguments.length !== 0) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "gensym-id");
while (true) {
return gensym_id_125("G__");
}
}
if (arguments.length === 1) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "gensym-id");
let prefix_126 = arguments[0];
while (true) {
return $$RT.symbol($$RT.str(prefix_126, $$RT.swap(gid_76, $$RT.inc)));
}
}
throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "gensym-id");
});
gensym_id_77;
simple_kw_QMARK__80 = (function simple_kw_QMARK__127(k_128, text_129) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "simple-kw?");
while (true) {
{
const and__13_130 = $$RT.isKeyword(k_128);
if ($$RT.truthy(and__13_130)) {
{
const and__14_131 = $$RT.isNil($$RT.namespace_(k_128));
if ($$RT.truthy(and__14_131)) {
return $$RT.eq($$RT.name_(k_128), text_129);
} else {
return and__14_131;
}
}
} else {
return and__13_130;
}
}
}
});
simple_kw_QMARK__80;
sym_named_78 = (function sym_named_132() {
if (arguments.length === 1) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "sym-named");
let text_133 = arguments[0];
while (true) {
return $$RT.symbol(text_133);
}
}
if (arguments.length === 2) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "sym-named");
let ns_name_134 = arguments[0];
let text_135 = arguments[1];
while (true) {
return $$RT.symbol(ns_name_134, text_135);
}
}
throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "sym-named");
});
sym_named_78;
destructure_81 = (function destructure_136(bindings_137) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "destructure");
while (true) {
{
const pairs_139 = clj_lisp_util_138.to_array(bindings_137);
const out_140 = new Array();
($$RT.truthy($$RT.isOdd($$RT.alength(pairs_139))) ? ((() => { throw new Error("Binding vector requires an even number of forms"); })()) : (null));
(() => {
let i_141 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_141, $$RT.alength(pairs_139)))) {
pb_82(out_140, $$RT.aget(pairs_139, i_141), $$RT.aget(pairs_139, $$RT.inc(i_141)));
const recur_142 = $$RT.add(i_141, 2);
i_141 = recur_142;
continue;
} else {
return null;
}
}
})();
return out_140;
}
}
});
destructure_81;
pb_82 = (function pb_143(out_144, bind_145, val_146) {
if (arguments.length !== 3) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "pb");
while (true) {
if ($$RT.truthy($$RT.isSymbol(bind_145))) {
out_144.push(bind_145);
return out_144.push(val_146);
} else {
if ($$RT.truthy($$RT.isVector(bind_145))) {
return pvec_83(out_144, bind_145, val_146);
} else {
if ($$RT.truthy($$RT.isMap(bind_145))) {
return pmap_84(out_144, bind_145, val_146);
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
throw new Error($$RT.str("Unsupported binding form: ", $$RT.prStr(bind_145)));
} else {
return null;
}
}
}
}
}
});
pb_82;
pvec_83 = (function pvec_147(out_148, bind_149, val_150) {
if (arguments.length !== 3) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "pvec");
while (true) {
{
const gvec_151 = gensym_id_77("vec__");
const items_152 = clj_lisp_util_138.to_array(bind_149);
out_148.push(gvec_151);
out_148.push(val_150);
return (() => {
let i_153 = 0;
let n_154 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_153, $$RT.alength(items_152)))) {
{
const item_155 = $$RT.aget(items_152, i_153);
if ($$RT.truthy(simple_kw_QMARK__80(item_155, "as"))) {
pb_82(out_148, $$RT.aget(items_152, $$RT.inc(i_153)), gvec_151);
const recur_156 = $$RT.add(i_153, 2);
const recur_157 = n_154;
i_153 = recur_156;
n_154 = recur_157;
continue;
} else {
if ($$RT.truthy((() => {
const and__15_158 = $$RT.isSymbol(item_155);
return ($$RT.truthy(and__15_158) ? ((() => {
const and__16_159 = $$RT.isNil($$RT.namespace_(item_155));
return ($$RT.truthy(and__16_159) ? ($$RT.eq($$RT.name_(item_155), "&")) : (and__16_159));
})()) : (and__15_158));
})())) {
pb_82(out_148, $$RT.aget(items_152, $$RT.inc(i_153)), $$RT.list(sym_named_78("nthrest"), gvec_151, n_154));
const recur_160 = $$RT.add(i_153, 2);
const recur_161 = n_154;
i_153 = recur_160;
n_154 = recur_161;
continue;
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
pb_82(out_148, item_155, $$RT.list(sym_named_78("nth"), gvec_151, n_154, null));
const recur_162 = $$RT.inc(i_153);
const recur_163 = $$RT.inc(n_154);
i_153 = recur_162;
n_154 = recur_163;
continue;
} else {
return null;
}
}
}
}
} else {
return null;
}
}
})();
}
}
});
pvec_83;
pmap_84 = (function pmap_164(out_165, bind_166, val_167) {
if (arguments.length !== 3) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "pmap");
while (true) {
{
const gmap_168 = gensym_id_77("map__");
const defaults_169 = ($$RT.truthy($$RT.contains(bind_166, $$RT.keyword("or"))) ? ($$RT.get(bind_166, $$RT.keyword("or"))) : (null));
out_165.push(gmap_168);
out_165.push(val_167);
($$RT.truthy($$RT.contains(bind_166, $$RT.keyword("as"))) ? (pb_82(out_165, $$RT.get(bind_166, $$RT.keyword("as")), gmap_168)) : (null));
return (() => {
let s_170 = $$RT.seq(bind_166);
while (true) {
if ($$RT.truthy(s_170)) {
(() => {
const entry_171 = $$RT.first(s_170);
const k_172 = $$RT.first(entry_171);
const v_173 = $$RT.second(entry_171);
return ($$RT.truthy((() => {
const and__17_174 = $$RT.isKeyword(k_172);
return ($$RT.truthy(and__17_174) ? ((() => {
const and__18_175 = $$RT.isNil($$RT.namespace_(k_172));
return ($$RT.truthy(and__18_175) ? ((() => {
const or__19_176 = $$RT.eq($$RT.name_(k_172), "as");
return ($$RT.truthy(or__19_176) ? (or__19_176) : ($$RT.eq($$RT.name_(k_172), "or")));
})()) : (and__18_175));
})()) : (and__17_174));
})()) ? (null) : (($$RT.truthy((() => {
const and__20_177 = $$RT.isKeyword(k_172);
return ($$RT.truthy(and__20_177) ? ($$RT.eq($$RT.name_(k_172), "keys")) : (and__20_177));
})()) ? ((() => {
let idents_178 = $$RT.seq(clj_lisp_util_138.to_array(v_173));
while (true) {
if ($$RT.truthy(idents_178)) {
{
const ident_179 = $$RT.first(idents_178);
bind_key_85(out_165, gmap_168, local_sym_86(ident_179), lookup_key_87(k_172, ident_179), defaults_169);
const recur_180 = $$RT.next(idents_178);
idents_178 = recur_180;
continue;
}
} else {
return null;
}
}
})()) : (($$RT.truthy((() => {
const and__21_181 = $$RT.isKeyword(k_172);
return ($$RT.truthy(and__21_181) ? ($$RT.eq($$RT.name_(k_172), "strs")) : (and__21_181));
})()) ? ((() => {
let idents_182 = $$RT.seq(clj_lisp_util_138.to_array(v_173));
while (true) {
if ($$RT.truthy(idents_182)) {
{
const ident_183 = $$RT.first(idents_182);
bind_key_85(out_165, gmap_168, local_sym_86(ident_183), $$RT.name_(ident_183), defaults_169);
const recur_184 = $$RT.next(idents_182);
idents_182 = recur_184;
continue;
}
} else {
return null;
}
}
})()) : (($$RT.truthy((() => {
const and__22_185 = $$RT.isKeyword(k_172);
return ($$RT.truthy(and__22_185) ? ($$RT.eq($$RT.name_(k_172), "syms")) : (and__22_185));
})()) ? ((() => {
let idents_186 = $$RT.seq(clj_lisp_util_138.to_array(v_173));
while (true) {
if ($$RT.truthy(idents_186)) {
{
const ident_187 = $$RT.first(idents_186);
bind_key_85(out_165, gmap_168, local_sym_86(ident_187), $$RT.list(sym_named_78("quote"), sym_named_78($$RT.namespace_(ident_187), $$RT.name_(ident_187))), defaults_169);
const recur_188 = $$RT.next(idents_186);
idents_186 = recur_188;
continue;
}
} else {
return null;
}
}
})()) : (($$RT.truthy($$RT.keyword("else")) ? (bind_key_85(out_165, gmap_168, k_172, v_173, defaults_169)) : (null))))))))));
})();
const recur_189 = $$RT.next(s_170);
s_170 = recur_189;
continue;
} else {
return null;
}
}
})();
}
}
});
pmap_84;
bind_key_85 = (function bind_key_190(out_191, gmap_192, local_193, key_form_194, defaults_195) {
if (arguments.length !== 5) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "bind-key");
while (true) {
{
const init_198 = ($$RT.truthy((() => {
const and__23_196 = $$RT.isMap(defaults_195);
return ($$RT.truthy(and__23_196) ? ((() => {
const and__24_197 = $$RT.isSymbol(local_193);
return ($$RT.truthy(and__24_197) ? ($$RT.contains(defaults_195, local_193)) : (and__24_197));
})()) : (and__23_196));
})()) ? ($$RT.list(sym_named_78("get"), gmap_192, key_form_194, $$RT.get(defaults_195, local_193))) : ($$RT.list(sym_named_78("get"), gmap_192, key_form_194)));
return pb_82(out_191, local_193, init_198);
}
}
});
bind_key_85;
local_sym_86 = (function local_sym_199(ident_200) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "local-sym");
while (true) {
if ($$RT.truthy((() => {
const or__25_201 = $$RT.isSymbol(ident_200);
return ($$RT.truthy(or__25_201) ? (or__25_201) : ($$RT.isKeyword(ident_200)));
})())) {
return sym_named_78($$RT.name_(ident_200));
} else {
throw new Error($$RT.str("Bad :keys/:strs/:syms entry: ", $$RT.prStr(ident_200)));
}
}
});
local_sym_86;
lookup_key_87 = (function lookup_key_202(keys_kw_203, ident_204) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "lookup-key");
while (true) {
if ($$RT.truthy($$RT.isKeyword(ident_204))) {
return sym_named_kw_79($$RT.namespace_(ident_204), $$RT.name_(ident_204));
} else {
return sym_named_kw_79((() => {
const or__26_205 = $$RT.namespace_(keys_kw_203);
return ($$RT.truthy(or__26_205) ? (or__26_205) : ($$RT.namespace_(ident_204)));
})(), $$RT.name_(ident_204));
}
}
});
lookup_key_87;
sym_named_kw_79 = (function sym_named_kw_206() {
if (arguments.length === 1) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "sym-named-kw");
let text_207 = arguments[0];
while (true) {
return $$RT.keyword(text_207);
}
}
if (arguments.length === 2) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "sym-named-kw");
let ns_name_208 = arguments[0];
let text_209 = arguments[1];
while (true) {
if ($$RT.truthy($$RT.isNil(ns_name_208))) {
return $$RT.keyword(text_209);
} else {
return $$RT.keyword(ns_name_208, text_209);
}
}
}
throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "sym-named-kw");
});
sym_named_kw_79;
var amp_QMARK__214 = (function amp_QMARK__210(item_211) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "amp?");
while (true) {
{
const and__27_212 = $$RT.isSymbol(item_211);
if ($$RT.truthy(and__27_212)) {
{
const and__28_213 = $$RT.isNil($$RT.namespace_(item_211));
if ($$RT.truthy(and__28_213)) {
return $$RT.eq($$RT.name_(item_211), "&");
} else {
return and__28_213;
}
}
} else {
return and__27_212;
}
}
}
});
amp_QMARK__214;
fn_params_88 = (function fn_params_215(params_vec_216) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn-params");
while (true) {
{
const items_217 = clj_lisp_util_138.to_array(params_vec_216);
const complex_229 = (() => {
let i_218 = 0;
let found_219 = false;
while (true) {
if ($$RT.truthy((() => {
const or__29_220 = found_219;
return ($$RT.truthy(or__29_220) ? (or__29_220) : ($$RT.gte(i_218, $$RT.alength(items_217))));
})())) {
return found_219;
} else {
{
const item_221 = $$RT.aget(items_217, i_218);
if ($$RT.truthy(amp_QMARK__214(item_221))) {
const recur_222 = $$RT.add(i_218, 2);
const recur_223 = (() => {
const or__30_224 = found_219;
return ($$RT.truthy(or__30_224) ? (or__30_224) : ((() => {
const and__31_225 = $$RT.aget(items_217, $$RT.inc(i_218));
return ($$RT.truthy(and__31_225) ? ($$RT.not($$RT.isSymbol($$RT.aget(items_217, $$RT.inc(i_218))))) : (and__31_225));
})()));
})();
i_218 = recur_222;
found_219 = recur_223;
continue;
} else {
const recur_226 = $$RT.inc(i_218);
const recur_227 = (() => {
const or__32_228 = found_219;
return ($$RT.truthy(or__32_228) ? (or__32_228) : ($$RT.not($$RT.isSymbol(item_221))));
})();
i_218 = recur_226;
found_219 = recur_227;
continue;
}
}
}
}
})();
if ($$RT.truthy(complex_229)) {
{
const params_230 = new Array();
const prelude_231 = new Array();
(() => {
let i_232 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_232, $$RT.alength(items_217)))) {
{
const item_233 = $$RT.aget(items_217, i_232);
if ($$RT.truthy(amp_QMARK__214(item_233))) {
{
const rest_form_234 = $$RT.aget(items_217, $$RT.inc(i_232));
params_230.push(item_233);
($$RT.truthy($$RT.isSymbol(rest_form_234)) ? (params_230.push(rest_form_234)) : ((() => {
const g_235 = gensym_id_77("rest__");
const extra_236 = destructure_81($$RT.vector(rest_form_234, g_235));
return (() => {
params_230.push(g_235);
return (() => {
let s_237 = $$RT.seq(extra_236);
while (true) {
if ($$RT.truthy(s_237)) {
prelude_231.push($$RT.first(s_237));
const recur_238 = $$RT.next(s_237);
s_237 = recur_238;
continue;
} else {
return null;
}
}
})();
})();
})()));
const recur_239 = $$RT.add(i_232, 2);
i_232 = recur_239;
continue;
}
} else {
($$RT.truthy($$RT.isSymbol(item_233)) ? (params_230.push(item_233)) : ((() => {
const g_240 = gensym_id_77("p__");
const extra_241 = destructure_81($$RT.vector(item_233, g_240));
return (() => {
params_230.push(g_240);
return (() => {
let s_242 = $$RT.seq(extra_241);
while (true) {
if ($$RT.truthy(s_242)) {
prelude_231.push($$RT.first(s_242));
const recur_243 = $$RT.next(s_242);
s_242 = recur_243;
continue;
} else {
return null;
}
}
})();
})();
})()));
const recur_244 = $$RT.inc(i_232);
i_232 = recur_244;
continue;
}
}
} else {
return null;
}
}
})();
return $$RT.hashMap($$RT.keyword("params"), $$RT.apply($$RT.vector, $$RT.seq(params_230)), $$RT.keyword("prelude"), prelude_231);
}
} else {
return $$RT.hashMap($$RT.keyword("params"), params_vec_216, $$RT.keyword("prelude"), null);
}
}
}
});
fn_params_88;
with_prelude_89 = (function with_prelude_245(body_246, prelude_247) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "with-prelude");
while (true) {
if ($$RT.truthy((() => {
const or__33_248 = $$RT.isNil(prelude_247);
return ($$RT.truthy(or__33_248) ? (or__33_248) : ($$RT.isZero($$RT.alength(prelude_247))));
})())) {
return body_246;
} else {
{
const forms_249 = ($$RT.truthy($$RT.isPos($$RT.alength(body_246))) ? (body_246) : ([null]));
return [$$RT.apply($$RT.list, $$RT.concat($$RT.list(sym_named_78("let*"), $$RT.apply($$RT.vector, $$RT.seq(prelude_247))), $$RT.seq(forms_249)))];
}
}
}
});
with_prelude_89;
var splice_253 = (function splice_250(heads_251, tail_252) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "splice");
while (true) {
return $$RT.apply($$RT.list, $$RT.concat(heads_251, $$RT.seq(tail_252)));
}
});
splice_253;
fn_macro_90 = (function fn_macro_254(form_255) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn-macro");
while (true) {
{
const items_256 = clj_lisp_util_138.to_array(form_255);
const named_257 = $$RT.isSymbol($$RT.aget(items_256, 1));
const i_258 = ($$RT.truthy(named_257) ? (2) : (1));
const fn_name_259 = ($$RT.truthy(named_257) ? ($$RT.aget(items_256, 1)) : (null));
if ($$RT.truthy($$RT.isVector($$RT.aget(items_256, i_258)))) {
{
const parsed_260 = fn_params_88($$RT.aget(items_256, i_258));
const body_261 = with_prelude_89(items_256.slice($$RT.inc(i_258)), $$RT.invoke($$RT.keyword("prelude"), parsed_260));
const params_262 = $$RT.invoke($$RT.keyword("params"), parsed_260);
const head_263 = ($$RT.truthy(fn_name_259) ? ($$RT.list(sym_named_78("fn*"), fn_name_259, params_262)) : ($$RT.list(sym_named_78("fn*"), params_262)));
return splice_253(head_263, body_261);
}
} else {
{
const clauses_264 = new Array();
(() => {
let j_265 = i_258;
while (true) {
if ($$RT.truthy($$RT.lt(j_265, $$RT.alength(items_256)))) {
(() => {
const clause_266 = clj_lisp_util_138.to_array($$RT.aget(items_256, j_265));
return (() => {
($$RT.truthy($$RT.isVector($$RT.aget(clause_266, 0))) ? (null) : ((() => { throw new Error("fn arity must start with a vector"); })()));
return (() => {
const parsed_267 = fn_params_88($$RT.aget(clause_266, 0));
const body_268 = with_prelude_89(clause_266.slice(1), $$RT.invoke($$RT.keyword("prelude"), parsed_267));
return clauses_264.push(splice_253($$RT.list($$RT.invoke($$RT.keyword("params"), parsed_267)), body_268));
})();
})();
})();
const recur_269 = $$RT.inc(j_265);
j_265 = recur_269;
continue;
} else {
return null;
}
}
})();
if ($$RT.truthy(fn_name_259)) {
return splice_253($$RT.list(sym_named_78("fn*"), fn_name_259), clauses_264);
} else {
return splice_253($$RT.list(sym_named_78("fn*")), clauses_264);
}
}
}
}
}
});
fn_macro_90;
defn_macro_91 = (function defn_macro_270(form_271, priv_272) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "defn-macro");
while (true) {
{
const items_273 = clj_lisp_util_138.to_array(form_271);
const raw_274 = $$RT.aget(items_273, 1);
($$RT.truthy($$RT.isSymbol(raw_274)) ? (null) : ((() => { throw new Error("defn name must be a symbol"); })()));
{
const i_275 = $$RT.atom(2);
const doc_277 = ($$RT.truthy($$RT.isString($$RT.aget(items_273, $$RT.deref(i_275)))) ? ((() => {
const text_276 = $$RT.aget(items_273, $$RT.deref(i_275));
return (() => {
$$RT.swap(i_275, $$RT.inc);
return text_276;
})();
})()) : (null));
const attrs_279 = ($$RT.truthy($$RT.isMap($$RT.aget(items_273, $$RT.deref(i_275)))) ? ((() => {
const m_278 = $$RT.aget(items_273, $$RT.deref(i_275));
return (() => {
$$RT.swap(i_275, $$RT.inc);
return m_278;
})();
})()) : (null));
const base_281 = (() => {
const m_280 = $$RT.meta(raw_274);
return ($$RT.truthy($$RT.isMap(m_280)) ? (m_280) : (null));
})();
const with_doc_282 = ($$RT.truthy($$RT.isSome(doc_277)) ? (($$RT.truthy(base_281) ? ($$RT.assoc(base_281, $$RT.keyword("doc"), doc_277)) : ($$RT.hashMap($$RT.keyword("doc"), doc_277)))) : (base_281));
const with_attrs_288 = ($$RT.truthy(attrs_279) ? ((() => {
let s_283 = $$RT.seq(attrs_279);
let acc_284 = with_doc_282;
while (true) {
if ($$RT.truthy(s_283)) {
{
const entry_285 = $$RT.first(s_283);
const recur_286 = $$RT.next(s_283);
const recur_287 = ($$RT.truthy(acc_284) ? ($$RT.assoc(acc_284, $$RT.first(entry_285), $$RT.second(entry_285))) : ($$RT.hashMap($$RT.first(entry_285), $$RT.second(entry_285))));
s_283 = recur_286;
acc_284 = recur_287;
continue;
}
} else {
return acc_284;
}
}
})()) : (with_doc_282));
const with_priv_289 = ($$RT.truthy(priv_272) ? (($$RT.truthy(with_attrs_288) ? ($$RT.assoc(with_attrs_288, $$RT.keyword("private"), true)) : ($$RT.hashMap($$RT.keyword("private"), true)))) : (with_attrs_288));
const plain_290 = ($$RT.truthy($$RT.namespace_(raw_274)) ? ($$RT.symbol($$RT.namespace_(raw_274), $$RT.name_(raw_274))) : ($$RT.symbol($$RT.name_(raw_274))));
const named_291 = ($$RT.truthy(with_priv_289) ? ($$RT.withMeta(plain_290, with_priv_289)) : (raw_274));
return $$RT.list(sym_named_78("def"), named_291, splice_253($$RT.list(sym_named_78("fn"), plain_290), items_273.slice($$RT.deref(i_275))));
}
}
}
});
defn_macro_91;
let_macro_92 = (function let_macro_292(form_293) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "let-macro");
while (true) {
{
const items_294 = clj_lisp_util_138.to_array(form_293);
($$RT.truthy($$RT.isVector($$RT.aget(items_294, 1))) ? (null) : ((() => { throw new Error("let requires a vector for its binding"); })()));
return splice_253($$RT.list(sym_named_78("let*"), $$RT.apply($$RT.vector, $$RT.seq(destructure_81($$RT.aget(items_294, 1))))), items_294.slice(2));
}
}
});
let_macro_92;
var every_symbol_QMARK__299 = (function every_symbol_QMARK__295(items_296) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "every-symbol?");
while (true) {
return (() => {
let i_297 = 0;
while (true) {
if ($$RT.truthy($$RT.gte(i_297, $$RT.alength(items_296)))) {
return true;
} else {
if ($$RT.truthy($$RT.isSymbol($$RT.aget(items_296, i_297)))) {
const recur_298 = $$RT.inc(i_297);
i_297 = recur_298;
continue;
} else {
return false;
}
}
}
})();
}
});
every_symbol_QMARK__299;
loop_macro_93 = (function loop_macro_300(form_301) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "loop-macro");
while (true) {
{
const items_302 = clj_lisp_util_138.to_array(form_301);
const bindings_303 = $$RT.aget(items_302, 1);
($$RT.truthy($$RT.isVector(bindings_303)) ? (null) : ((() => { throw new Error("loop requires a vector for its binding"); })()));
{
const pairs_304 = clj_lisp_util_138.to_array(bindings_303);
($$RT.truthy($$RT.isOdd($$RT.alength(pairs_304))) ? ((() => { throw new Error("loop requires an even number of forms in binding vector"); })()) : (null));
{
const bs_305 = new Array();
const vs_306 = new Array();
(() => {
let i_307 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_307, $$RT.alength(pairs_304)))) {
bs_305.push($$RT.aget(pairs_304, i_307));
vs_306.push($$RT.aget(pairs_304, $$RT.inc(i_307)));
const recur_308 = $$RT.add(i_307, 2);
i_307 = recur_308;
continue;
} else {
return null;
}
}
})();
if ($$RT.truthy(every_symbol_QMARK__299(bs_305))) {
return splice_253($$RT.list(sym_named_78("loop*"), bindings_303), items_302.slice(2));
} else {
{
const gs_309 = new Array();
const outer_310 = new Array();
const loop_binds_311 = new Array();
const inner_312 = new Array();
(() => {
let i_313 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_313, $$RT.alength(bs_305)))) {
gs_309.push(($$RT.truthy($$RT.isSymbol($$RT.aget(bs_305, i_313))) ? ($$RT.aget(bs_305, i_313)) : (gensym_id_77("loop__"))));
const recur_314 = $$RT.inc(i_313);
i_313 = recur_314;
continue;
} else {
return null;
}
}
})();
(() => {
let i_315 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_315, $$RT.alength(bs_305)))) {
($$RT.truthy($$RT.isSymbol($$RT.aget(bs_305, i_315))) ? ((() => {
outer_310.push($$RT.aget(gs_309, i_315));
return outer_310.push($$RT.aget(vs_306, i_315));
})()) : ((() => {
outer_310.push($$RT.aget(gs_309, i_315));
outer_310.push($$RT.aget(vs_306, i_315));
outer_310.push($$RT.aget(bs_305, i_315));
return outer_310.push($$RT.aget(gs_309, i_315));
})()));
const recur_316 = $$RT.inc(i_315);
i_315 = recur_316;
continue;
} else {
return null;
}
}
})();
(() => {
let i_317 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_317, $$RT.alength(gs_309)))) {
loop_binds_311.push($$RT.aget(gs_309, i_317));
loop_binds_311.push($$RT.aget(gs_309, i_317));
inner_312.push($$RT.aget(bs_305, i_317));
inner_312.push($$RT.aget(gs_309, i_317));
const recur_318 = $$RT.inc(i_317);
i_317 = recur_318;
continue;
} else {
return null;
}
}
})();
return $$RT.list(sym_named_78("let"), $$RT.apply($$RT.vector, $$RT.seq(outer_310)), $$RT.list(sym_named_78("loop*"), $$RT.apply($$RT.vector, $$RT.seq(loop_binds_311)), splice_253($$RT.list(sym_named_78("let"), $$RT.apply($$RT.vector, $$RT.seq(inner_312))), items_302.slice(2))));
}
}
}
}
}
}
});
loop_macro_93;
when_macro_94 = (function when_macro_319(form_320) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "when-macro");
while (true) {
{
const items_321 = clj_lisp_util_138.to_array(form_320);
return $$RT.list(sym_named_78("if"), $$RT.aget(items_321, 1), splice_253($$RT.list(sym_named_78("do")), items_321.slice(2)));
}
}
});
when_macro_94;
when_not_macro_95 = (function when_not_macro_322(form_323) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "when-not-macro");
while (true) {
{
const items_324 = clj_lisp_util_138.to_array(form_323);
return $$RT.list(sym_named_78("if"), $$RT.aget(items_324, 1), null, splice_253($$RT.list(sym_named_78("do")), items_324.slice(2)));
}
}
});
when_not_macro_95;
if_not_macro_96 = (function if_not_macro_325(form_326) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "if-not-macro");
while (true) {
{
const items_327 = clj_lisp_util_138.to_array(form_326);
return $$RT.list(sym_named_78("if"), $$RT.aget(items_327, 1), $$RT.aget(items_327, 3), $$RT.aget(items_327, 2));
}
}
});
if_not_macro_96;
cond_macro_97 = (function cond_macro_328(form_329) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "cond-macro");
while (true) {
{
const items_330 = (clj_lisp_util_138.to_array(form_329)).slice(1);
if ($$RT.truthy($$RT.isZero($$RT.alength(items_330)))) {
return null;
} else {
if ($$RT.truthy($$RT.eq($$RT.alength(items_330), 1))) {
throw new Error("cond requires an even number of forms");
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
return $$RT.list(sym_named_78("if"), $$RT.aget(items_330, 0), $$RT.aget(items_330, 1), cond_macro_328(splice_253($$RT.list(sym_named_78("cond")), items_330.slice(2))));
} else {
return null;
}
}
}
}
}
});
cond_macro_97;
and_macro_98 = (function and_macro_331(form_332) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "and-macro");
while (true) {
{
const items_333 = (clj_lisp_util_138.to_array(form_332)).slice(1);
if ($$RT.truthy($$RT.isZero($$RT.alength(items_333)))) {
return true;
} else {
if ($$RT.truthy($$RT.eq($$RT.alength(items_333), 1))) {
return $$RT.aget(items_333, 0);
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
{
const g_334 = gensym_id_77("and__");
return $$RT.list(sym_named_78("let*"), $$RT.vector(g_334, $$RT.aget(items_333, 0)), $$RT.list(sym_named_78("if"), g_334, and_macro_331(splice_253($$RT.list(sym_named_78("and")), items_333.slice(1))), g_334));
}
} else {
return null;
}
}
}
}
}
});
and_macro_98;
or_macro_99 = (function or_macro_335(form_336) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "or-macro");
while (true) {
{
const items_337 = (clj_lisp_util_138.to_array(form_336)).slice(1);
if ($$RT.truthy($$RT.isZero($$RT.alength(items_337)))) {
return null;
} else {
if ($$RT.truthy($$RT.eq($$RT.alength(items_337), 1))) {
return $$RT.aget(items_337, 0);
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
{
const g_338 = gensym_id_77("or__");
return $$RT.list(sym_named_78("let*"), $$RT.vector(g_338, $$RT.aget(items_337, 0)), $$RT.list(sym_named_78("if"), g_338, g_338, or_macro_335(splice_253($$RT.list(sym_named_78("or")), items_337.slice(1)))));
}
} else {
return null;
}
}
}
}
}
});
or_macro_99;
threadable_call_QMARK__100 = (function threadable_call_QMARK__339(step_340) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "threadable-call?");
while (true) {
{
const or__34_342 = (() => {
const and__35_341 = $$RT.isList(step_340);
return ($$RT.truthy(and__35_341) ? ($$RT.isPos($$RT.count(step_340))) : (and__35_341));
})();
if ($$RT.truthy(or__34_342)) {
return or__34_342;
} else {
return $$RT.eq(clj_lisp_util_138.js_class(step_340), "Cons");
}
}
}
});
threadable_call_QMARK__100;
insert_thread_101 = (function insert_thread_343(step_344, value_345, last_346) {
if (arguments.length !== 3) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "insert-thread");
while (true) {
if ($$RT.truthy(threadable_call_QMARK__100(step_344))) {
{
const parts_347 = clj_lisp_util_138.to_array(step_344);
if ($$RT.truthy(last_346)) {
return splice_253($$RT.apply($$RT.list, $$RT.seq(parts_347)), [value_345]);
} else {
return splice_253($$RT.list($$RT.aget(parts_347, 0), value_345), parts_347.slice(1));
}
}
} else {
return $$RT.list(step_344, value_345);
}
}
});
insert_thread_101;
thread_macro_102 = (function thread_macro_348(form_349, last_350) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "thread-macro");
while (true) {
{
const items_351 = clj_lisp_util_138.to_array(form_349);
return (() => {
let i_352 = 2;
let current_353 = $$RT.aget(items_351, 1);
while (true) {
if ($$RT.truthy($$RT.gte(i_352, $$RT.alength(items_351)))) {
if ($$RT.truthy($$RT.isNil(current_353))) {
return null;
} else {
return current_353;
}
} else {
const recur_354 = $$RT.inc(i_352);
const recur_355 = insert_thread_101($$RT.aget(items_351, i_352), current_353, last_350);
i_352 = recur_354;
current_353 = recur_355;
continue;
}
}
})();
}
}
});
thread_macro_102;
some_thread_103 = (function some_thread_356(form_357, last_358) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "some-thread");
while (true) {
{
const items_359 = clj_lisp_util_138.to_array(form_357);
const steps_360 = items_359.slice(1);
if ($$RT.truthy($$RT.isZero($$RT.alength(steps_360)))) {
return null;
} else {
if ($$RT.truthy($$RT.eq($$RT.alength(steps_360), 1))) {
return $$RT.aget(steps_360, 0);
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
{
const g_361 = gensym_id_77("thread__");
const threaded_362 = insert_thread_101($$RT.aget(steps_360, 1), g_361, last_358);
return $$RT.list(sym_named_78("let*"), $$RT.vector(g_361, $$RT.aget(steps_360, 0)), $$RT.list(sym_named_78("if"), $$RT.list(sym_named_78("nil?"), g_361), null, some_thread_356(splice_253($$RT.list($$RT.aget(items_359, 0), threaded_362), steps_360.slice(2)), last_358)));
}
} else {
return null;
}
}
}
}
}
});
some_thread_103;
as_macro_104 = (function as_macro_363(form_364) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "as-macro");
while (true) {
{
const items_365 = clj_lisp_util_138.to_array(form_364);
const binding_name_366 = $$RT.aget(items_365, 2);
return (() => {
let i_367 = 3;
let current_368 = $$RT.aget(items_365, 1);
while (true) {
if ($$RT.truthy($$RT.gte(i_367, $$RT.alength(items_365)))) {
return current_368;
} else {
const recur_369 = $$RT.inc(i_367);
const recur_370 = $$RT.list(sym_named_78("let*"), $$RT.vector(binding_name_366, current_368), $$RT.aget(items_365, i_367));
i_367 = recur_369;
current_368 = recur_370;
continue;
}
}
})();
}
}
});
as_macro_104;
cond_thread_105 = (function cond_thread_371(form_372, last_373) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "cond-thread");
while (true) {
{
const items_374 = clj_lisp_util_138.to_array(form_372);
const clauses_375 = items_374.slice(2);
($$RT.truthy($$RT.isOdd($$RT.alength(clauses_375))) ? ((() => { throw new Error("cond-> requires an even number of clause forms"); })()) : (null));
{
const g_376 = gensym_id_77("cond__");
return (() => {
let i_377 = $$RT.sub($$RT.alength(clauses_375), 2);
let result_378 = g_376;
while (true) {
if ($$RT.truthy($$RT.isNeg(i_377))) {
return $$RT.list(sym_named_78("let*"), $$RT.vector(g_376, $$RT.aget(items_374, 1)), result_378);
} else {
{
const threaded_379 = insert_thread_101($$RT.aget(clauses_375, $$RT.inc(i_377)), g_376, last_373);
const recur_380 = $$RT.sub(i_377, 2);
const recur_381 = $$RT.list(sym_named_78("let*"), $$RT.vector(g_376, $$RT.list(sym_named_78("if"), $$RT.aget(clauses_375, i_377), threaded_379, g_376)), result_378);
i_377 = recur_380;
result_378 = recur_381;
continue;
}
}
}
})();
}
}
}
});
cond_thread_105;
if_let_macro_106 = (function if_let_macro_382(form_383, some_384) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "if-let-macro");
while (true) {
{
const items_385 = clj_lisp_util_138.to_array(form_383);
const binds_386 = clj_lisp_util_138.to_array($$RT.aget(items_385, 1));
($$RT.truthy($$RT.notEq($$RT.alength(binds_386), 2)) ? ((() => { throw new Error("if-let requires one binding pair"); })()) : (null));
{
const binding_name_387 = $$RT.aget(binds_386, 0);
const test_388 = ($$RT.truthy(some_384) ? ($$RT.list(sym_named_78("some?"), binding_name_387)) : (binding_name_387));
return $$RT.list(sym_named_78("let"), $$RT.vector(binding_name_387, $$RT.aget(binds_386, 1)), $$RT.list(sym_named_78("if"), test_388, $$RT.aget(items_385, 2), $$RT.aget(items_385, 3)));
}
}
}
});
if_let_macro_106;
when_let_macro_107 = (function when_let_macro_389(form_390, some_391) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "when-let-macro");
while (true) {
{
const items_392 = clj_lisp_util_138.to_array(form_390);
const binds_393 = clj_lisp_util_138.to_array($$RT.aget(items_392, 1));
($$RT.truthy($$RT.notEq($$RT.alength(binds_393), 2)) ? ((() => { throw new Error("when-let requires one binding pair"); })()) : (null));
{
const binding_name_394 = $$RT.aget(binds_393, 0);
const test_395 = ($$RT.truthy(some_391) ? ($$RT.list(sym_named_78("some?"), binding_name_394)) : (binding_name_394));
return $$RT.list(sym_named_78("let"), $$RT.vector(binding_name_394, $$RT.aget(binds_393, 1)), splice_253($$RT.list(sym_named_78("when"), test_395), items_392.slice(2)));
}
}
}
});
when_let_macro_107;
comment_macro_108 = (function comment_macro_396(_form_397) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "comment-macro");
while (true) {
return null;
}
});
comment_macro_108;
doto_macro_109 = (function doto_macro_398(form_399) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "doto-macro");
while (true) {
{
const items_400 = clj_lisp_util_138.to_array(form_399);
const g_401 = gensym_id_77("doto__");
const steps_402 = new Array();
(() => {
let i_403 = 2;
while (true) {
if ($$RT.truthy($$RT.lt(i_403, $$RT.alength(items_400)))) {
steps_402.push(insert_thread_101($$RT.aget(items_400, i_403), g_401, false));
const recur_404 = $$RT.inc(i_403);
i_403 = recur_404;
continue;
} else {
return null;
}
}
})();
return splice_253($$RT.list(sym_named_78("let*"), $$RT.vector(g_401, $$RT.aget(items_400, 1))), steps_402.concat([g_401]));
}
}
});
doto_macro_109;
dot_dot_macro_110 = (function dot_dot_macro_405(form_406) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "dot-dot-macro");
while (true) {
{
const items_407 = clj_lisp_util_138.to_array(form_406);
return (() => {
let i_408 = 2;
let current_409 = $$RT.aget(items_407, 1);
while (true) {
if ($$RT.truthy($$RT.gte(i_408, $$RT.alength(items_407)))) {
return current_409;
} else {
{
const step_410 = $$RT.aget(items_407, i_408);
if ($$RT.truthy($$RT.isList(step_410))) {
{
const parts_411 = clj_lisp_util_138.to_array(step_410);
const recur_412 = $$RT.inc(i_408);
const recur_413 = splice_253($$RT.list(sym_named_78("."), current_409, $$RT.aget(parts_411, 0)), parts_411.slice(1));
i_408 = recur_412;
current_409 = recur_413;
continue;
}
} else {
if ($$RT.truthy($$RT.isSymbol(step_410))) {
const recur_414 = $$RT.inc(i_408);
const recur_415 = $$RT.list(sym_named_78("."), current_409, sym_named_78($$RT.str("-", $$RT.name_(step_410))));
i_408 = recur_414;
current_409 = recur_415;
continue;
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
throw new Error(".. expects a member name or call");
} else {
return null;
}
}
}
}
}
}
})();
}
}
});
dot_dot_macro_110;
time_macro_111 = (function time_macro_416(form_417) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "time-macro");
while (true) {
{
const expr_418 = $$RT.aget(clj_lisp_util_138.to_array(form_417), 1);
const t_419 = gensym_id_77("t__");
const v_420 = gensym_id_77("v__");
return $$RT.list(sym_named_78("let*"), $$RT.vector(t_419, $$RT.list($$RT.symbol("js", "Date.now"))), $$RT.list(sym_named_78("let*"), $$RT.vector(v_420, expr_418), $$RT.list(sym_named_78("println"), "Elapsed:", $$RT.list(sym_named_78("-"), $$RT.list($$RT.symbol("js", "Date.now")), t_419), "ms"), v_420));
}
}
});
time_macro_111;
assert_macro_112 = (function assert_macro_421(form_422) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "assert-macro");
while (true) {
{
const items_423 = clj_lisp_util_138.to_array(form_422);
const message_424 = ($$RT.truthy($$RT.lt($$RT.alength(items_423), 3)) ? ($$RT.list(sym_named_78("str"), "Assert failed: ", $$RT.list(sym_named_78("pr-str"), $$RT.list(sym_named_78("quote"), $$RT.aget(items_423, 1))))) : ($$RT.aget(items_423, 2)));
return $$RT.list(sym_named_78("if"), $$RT.aget(items_423, 1), null, $$RT.list(sym_named_78("throw"), $$RT.list(sym_named_78("new"), $$RT.symbol("js", "Error"), message_424)));
}
}
});
assert_macro_112;
delay_macro_113 = (function delay_macro_425(form_426) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "delay-macro");
while (true) {
{
const body_427 = (clj_lisp_util_138.to_array(form_426)).slice(1);
const forms_428 = ($$RT.truthy($$RT.isPos($$RT.alength(body_427))) ? (body_427) : ([null]));
return $$RT.list(sym_named_78("delay*"), splice_253($$RT.list(sym_named_78("fn*"), $$RT.vector()), forms_428));
}
}
});
delay_macro_113;
lazy_seq_macro_114 = (function lazy_seq_macro_429(form_430) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "lazy-seq-macro");
while (true) {
{
const body_431 = (clj_lisp_util_138.to_array(form_430)).slice(1);
const forms_432 = ($$RT.truthy($$RT.isPos($$RT.alength(body_431))) ? (body_431) : ([null]));
return $$RT.list(sym_named_78("lazy-seq*"), splice_253($$RT.list(sym_named_78("fn*"), $$RT.vector()), forms_432));
}
}
});
lazy_seq_macro_114;
declare_macro_115 = (function declare_macro_433(form_434) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "declare-macro");
while (true) {
{
const names_435 = (clj_lisp_util_138.to_array(form_434)).slice(1);
const defs_436 = new Array();
(() => {
let i_437 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_437, $$RT.alength(names_435)))) {
defs_436.push($$RT.list(sym_named_78("def"), $$RT.aget(names_435, i_437)));
const recur_438 = $$RT.inc(i_437);
i_437 = recur_438;
continue;
} else {
return null;
}
}
})();
return splice_253($$RT.list(sym_named_78("do")), defs_436);
}
}
});
declare_macro_115;
dotimes_macro_116 = (function dotimes_macro_439(form_440) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "dotimes-macro");
while (true) {
{
const items_441 = clj_lisp_util_138.to_array(form_440);
const binding_442 = clj_lisp_util_138.to_array($$RT.aget(items_441, 1));
const limit_443 = gensym_id_77("n__");
return $$RT.list(sym_named_78("let*"), $$RT.vector(limit_443, $$RT.aget(binding_442, 1)), $$RT.list(sym_named_78("loop*"), $$RT.vector($$RT.aget(binding_442, 0), 0), $$RT.list(sym_named_78("if"), $$RT.list(sym_named_78("<"), $$RT.aget(binding_442, 0), limit_443), splice_253($$RT.list(sym_named_78("do")), (items_441.slice(2)).concat([$$RT.list(sym_named_78("recur"), $$RT.list(sym_named_78("inc"), $$RT.aget(binding_442, 0)))])), null)));
}
}
});
dotimes_macro_116;
parse_for_117 = (function parse_for_444(items_445) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "parse-for");
while (true) {
{
const raw_446 = new Array();
(() => {
let i_447 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_447, $$RT.alength(items_445)))) {
(() => {
const left_448 = $$RT.aget(items_445, i_447);
return ($$RT.truthy((() => {
const and__36_449 = $$RT.isKeyword(left_448);
return ($$RT.truthy(and__36_449) ? ((() => {
const and__37_450 = $$RT.isNil($$RT.namespace_(left_448));
return ($$RT.truthy(and__37_450) ? ((() => {
const or__38_451 = $$RT.eq($$RT.name_(left_448), "let");
return ($$RT.truthy(or__38_451) ? (or__38_451) : ((() => {
const or__39_452 = $$RT.eq($$RT.name_(left_448), "when");
return ($$RT.truthy(or__39_452) ? (or__39_452) : ($$RT.eq($$RT.name_(left_448), "while")));
})()));
})()) : (and__37_450));
})()) : (and__36_449));
})()) ? (raw_446.push(({mod: $$RT.name_(left_448), expr: $$RT.aget(items_445, $$RT.inc(i_447))}))) : (raw_446.push(({bind: left_448, expr: $$RT.aget(items_445, $$RT.inc(i_447))}))));
})();
const recur_453 = $$RT.add(i_447, 2);
i_447 = recur_453;
continue;
} else {
return null;
}
}
})();
{
const binds_454 = new Array();
(() => {
let i_455 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_455, $$RT.alength(raw_446)))) {
(() => {
const clause_456 = $$RT.aget(raw_446, i_455);
return ($$RT.truthy(clause_456.mod) ? ((() => {
const prev_457 = $$RT.aget(binds_454, $$RT.dec($$RT.alength(binds_454)));
return (() => {
($$RT.truthy(prev_457) ? (null) : ((() => { throw new Error("for modifier without a binding"); })()));
return ($$RT.truthy($$RT.eq(clause_456.mod, "let")) ? ((prev_457.lets = clause_456.expr)) : (($$RT.truthy($$RT.eq(clause_456.mod, "when")) ? ((prev_457.when = ($$RT.truthy(prev_457.when) ? ($$RT.list(sym_named_78("and"), prev_457.when, clause_456.expr)) : (clause_456.expr)))) : (($$RT.truthy($$RT.keyword("else")) ? ((prev_457.while = clause_456.expr)) : (null))))));
})();
})()) : (binds_454.push(({bind: clause_456.bind, expr: clause_456.expr, lets: null, when: null, while: null}))));
})();
const recur_458 = $$RT.inc(i_455);
i_455 = recur_458;
continue;
} else {
return null;
}
}
})();
return binds_454;
}
}
}
});
parse_for_117;
expand_for_118 = (function expand_for_459(clauses_460, body_461) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "expand-for");
while (true) {
if ($$RT.truthy($$RT.isZero($$RT.alength(clauses_460)))) {
return $$RT.list(sym_named_78("list"), splice_253($$RT.list(sym_named_78("do")), ($$RT.truthy($$RT.isPos($$RT.alength(body_461))) ? (body_461) : ([null]))));
} else {
{
const clause_462 = $$RT.aget(clauses_460, 0);
const inner0_463 = expand_for_459(clauses_460.slice(1), body_461);
const inner1_464 = ($$RT.truthy(clause_462.lets) ? ($$RT.list(sym_named_78("let"), clause_462.lets, inner0_463)) : (inner0_463));
const inner_465 = ($$RT.truthy(clause_462.when) ? ($$RT.list(sym_named_78("if"), clause_462.when, inner1_464, $$RT.list(sym_named_78("list")))) : (inner1_464));
const coll_466 = ($$RT.truthy(clause_462.while) ? ($$RT.list(sym_named_78("take-while"), $$RT.list(sym_named_78("fn"), $$RT.vector(clause_462.bind), clause_462.while), clause_462.expr)) : (clause_462.expr));
return $$RT.list(sym_named_78("mapcat"), $$RT.list(sym_named_78("fn"), $$RT.vector(clause_462.bind), inner_465), coll_466);
}
}
}
});
expand_for_118;
for_macro_119 = (function for_macro_467(form_468) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "for-macro");
while (true) {
{
const items_469 = clj_lisp_util_138.to_array(form_468);
return expand_for_118(parse_for_117(clj_lisp_util_138.to_array($$RT.aget(items_469, 1))), items_469.slice(2));
}
}
});
for_macro_119;
doseq_macro_120 = (function doseq_macro_470(form_471) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "doseq-macro");
while (true) {
{
const items_472 = clj_lisp_util_138.to_array(form_471);
return $$RT.list(sym_named_78("dorun"), splice_253($$RT.list(sym_named_78("for"), $$RT.aget(items_472, 1)), items_472.slice(2)));
}
}
});
doseq_macro_120;
when_first_macro_121 = (function when_first_macro_473(form_474) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "when-first-macro");
while (true) {
{
const items_475 = clj_lisp_util_138.to_array(form_474);
const binds_476 = clj_lisp_util_138.to_array($$RT.aget(items_475, 1));
const g_477 = gensym_id_77("xs__");
return $$RT.list(sym_named_78("let*"), $$RT.vector(g_477, $$RT.aget(binds_476, 1)), $$RT.list(sym_named_78("when"), $$RT.list(sym_named_78("seq"), g_477), splice_253($$RT.list(sym_named_78("let"), $$RT.vector($$RT.aget(binds_476, 0), $$RT.list(sym_named_78("first"), g_477))), items_475.slice(2))));
}
}
});
when_first_macro_121;
case_macro_122 = (function case_macro_478(form_479) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "case-macro");
while (true) {
{
const items_480 = clj_lisp_util_138.to_array(form_479);
const clauses_481 = items_480.slice(2);
const fallback_482 = ($$RT.truthy($$RT.isOdd($$RT.alength(clauses_481))) ? (clauses_481.pop()) : (null));
const g_483 = gensym_id_77("case__");
return (() => {
let i_484 = $$RT.sub($$RT.alength(clauses_481), 2);
let chain_485 = fallback_482;
while (true) {
if ($$RT.truthy($$RT.isNeg(i_484))) {
return $$RT.list(sym_named_78("let*"), $$RT.vector(g_483, $$RT.aget(items_480, 1)), chain_485);
} else {
{
const test_486 = $$RT.aget(clauses_481, i_484);
const tests_487 = ($$RT.truthy($$RT.isList(test_486)) ? (clj_lisp_util_138.to_array(test_486)) : ([test_486]));
const cond_form_493 = (() => {
let j_488 = 0;
let acc_489 = null;
while (true) {
if ($$RT.truthy($$RT.gte(j_488, $$RT.alength(tests_487)))) {
return acc_489;
} else {
{
const check_490 = $$RT.list(sym_named_78("="), g_483, $$RT.list(sym_named_78("quote"), $$RT.aget(tests_487, j_488)));
const recur_491 = $$RT.inc(j_488);
const recur_492 = ($$RT.truthy($$RT.isNil(acc_489)) ? (check_490) : ($$RT.list(sym_named_78("or"), acc_489, check_490)));
j_488 = recur_491;
acc_489 = recur_492;
continue;
}
}
}
})();
const recur_494 = $$RT.sub(i_484, 2);
const recur_495 = $$RT.list(sym_named_78("if"), cond_form_493, $$RT.aget(clauses_481, $$RT.inc(i_484)), chain_485);
i_484 = recur_494;
chain_485 = recur_495;
continue;
}
}
}
})();
}
}
});
case_macro_122;
condp_macro_123 = (function condp_macro_496(form_497) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "condp-macro");
while (true) {
{
const items_498 = clj_lisp_util_138.to_array(form_497);
const pred_499 = $$RT.aget(items_498, 1);
const expr_500 = $$RT.aget(items_498, 2);
const clauses_501 = items_498.slice(3);
const parsed_502 = new Array();
(() => {
let i_503 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_503, $$RT.alength(clauses_501)))) {
if ($$RT.truthy($$RT.eq(i_503, $$RT.dec($$RT.alength(clauses_501))))) {
return parsed_502.push(({fallback: $$RT.aget(clauses_501, i_503)}));
} else {
if ($$RT.truthy((() => {
const and__40_504 = $$RT.isKeyword($$RT.aget(clauses_501, $$RT.inc(i_503)));
return ($$RT.truthy(and__40_504) ? ((() => {
const and__41_505 = $$RT.isNil($$RT.namespace_($$RT.aget(clauses_501, $$RT.inc(i_503))));
return ($$RT.truthy(and__41_505) ? ($$RT.eq($$RT.name_($$RT.aget(clauses_501, $$RT.inc(i_503))), ">>")) : (and__41_505));
})()) : (and__40_504));
})())) {
parsed_502.push(({test: $$RT.aget(clauses_501, i_503), fn: $$RT.aget(clauses_501, $$RT.add(i_503, 2)), arrow: true}));
const recur_506 = $$RT.add(i_503, 3);
i_503 = recur_506;
continue;
} else {
parsed_502.push(({test: $$RT.aget(clauses_501, i_503), result: $$RT.aget(clauses_501, $$RT.inc(i_503))}));
const recur_507 = $$RT.add(i_503, 2);
i_503 = recur_507;
continue;
}
}
} else {
return null;
}
}
})();
{
const e_508 = gensym_id_77("expr__");
return (() => {
let i_509 = $$RT.dec($$RT.alength(parsed_502));
let chain_510 = null;
while (true) {
if ($$RT.truthy($$RT.isNeg(i_509))) {
return $$RT.list(sym_named_78("let*"), $$RT.vector(e_508, expr_500), chain_510);
} else {
{
const clause_511 = $$RT.aget(parsed_502, i_509);
if ($$RT.truthy((() => {
const and__42_512 = $$RT.isSome(clause_511.fallback);
return ($$RT.truthy(and__42_512) ? ($$RT.eq(i_509, $$RT.dec($$RT.alength(parsed_502)))) : (and__42_512));
})())) {
const recur_513 = $$RT.dec(i_509);
const recur_514 = clause_511.fallback;
i_509 = recur_513;
chain_510 = recur_514;
continue;
} else {
{
const g_515 = gensym_id_77("pred__");
const result_516 = ($$RT.truthy(clause_511.arrow) ? ($$RT.list(clause_511.fn, g_515)) : (clause_511.result));
const recur_517 = $$RT.dec(i_509);
const recur_518 = $$RT.list(sym_named_78("let*"), $$RT.vector(g_515, $$RT.list(pred_499, clause_511.test, e_508)), $$RT.list(sym_named_78("if"), g_515, result_516, chain_510));
i_509 = recur_517;
chain_510 = recur_518;
continue;
}
}
}
}
}
})();
}
}
}
});
condp_macro_123;
builtin_macros_124 = (function builtin_macros_519() {
if (arguments.length !== 0) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "builtin-macros");
while (true) {
{
const table_520 = new Map();
table_520.set("defn", (function fn_521(form_522) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn");
while (true) {
return defn_macro_91(form_522, false);
}
}));
table_520.set("defn-", (function fn_523(form_524) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn");
while (true) {
return defn_macro_91(form_524, true);
}
}));
table_520.set("fn", fn_macro_90);
table_520.set("let", let_macro_92);
table_520.set("loop", loop_macro_93);
table_520.set("when", when_macro_94);
table_520.set("when-not", when_not_macro_95);
table_520.set("when-let", (function fn_525(form_526) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn");
while (true) {
return when_let_macro_107(form_526, false);
}
}));
table_520.set("when-some", (function fn_527(form_528) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn");
while (true) {
return when_let_macro_107(form_528, true);
}
}));
table_520.set("when-first", when_first_macro_121);
table_520.set("if-not", if_not_macro_96);
table_520.set("if-let", (function fn_529(form_530) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn");
while (true) {
return if_let_macro_106(form_530, false);
}
}));
table_520.set("if-some", (function fn_531(form_532) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn");
while (true) {
return if_let_macro_106(form_532, true);
}
}));
table_520.set("cond", cond_macro_97);
table_520.set("condp", condp_macro_123);
table_520.set("case", case_macro_122);
table_520.set("and", and_macro_98);
table_520.set("or", or_macro_99);
table_520.set("->", (function fn_533(form_534) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn");
while (true) {
return thread_macro_102(form_534, false);
}
}));
table_520.set("->>", (function fn_535(form_536) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn");
while (true) {
return thread_macro_102(form_536, true);
}
}));
table_520.set("some->", (function fn_537(form_538) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn");
while (true) {
return some_thread_103(form_538, false);
}
}));
table_520.set("some->>", (function fn_539(form_540) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn");
while (true) {
return some_thread_103(form_540, true);
}
}));
table_520.set("as->", as_macro_104);
table_520.set("cond->", (function fn_541(form_542) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn");
while (true) {
return cond_thread_105(form_542, false);
}
}));
table_520.set("cond->>", (function fn_543(form_544) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn");
while (true) {
return cond_thread_105(form_544, true);
}
}));
table_520.set("comment", comment_macro_108);
table_520.set("doto", doto_macro_109);
table_520.set("..", dot_dot_macro_110);
table_520.set("time", time_macro_111);
table_520.set("assert", assert_macro_112);
table_520.set("delay", delay_macro_113);
table_520.set("for", for_macro_119);
table_520.set("doseq", doseq_macro_120);
table_520.set("dotimes", dotimes_macro_116);
table_520.set("declare", declare_macro_115);
table_520.set("lazy-seq", lazy_seq_macro_114);
return table_520;
}
}
});
builtin_macros_124;
export { destructure_81 as destructure, builtin_macros_124 as builtin_macros };
//# sourceMappingURL=macros.js.map
