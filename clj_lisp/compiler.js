import * as $$RT from "../src/runtime.js";
import * as clj_lisp_host_972 from "./host.js";
import * as clj_lisp_registry_1113 from "./registry.js";
import * as clj_lisp_macros_1124 from "./macros.js";
import * as clj_lisp_util_1127 from "./util.js";
import * as clj_lisp_reader_1898 from "./reader.js";
null;
var node_path_973 = clj_lisp_host_972.path_mod();
node_path_973;
var node_fs_974 = clj_lisp_host_972.fs_mod();
node_fs_974;
var runtime_file_975 = clj_lisp_host_972.runtime_file();
runtime_file_975;
var reserved_976 = $$RT.hashSet("break", "case", "catch", "class", "const", "continue", "debugger", "default", "delete", "do", "else", "export", "extends", "finally", "for", "function", "if", "import", "in", "instanceof", "new", "return", "super", "switch", "this", "throw", "try", "typeof", "var", "void", "while", "with", "yield", "enum", "await", "implements", "interface", "let", "package", "private", "protected", "public", "static", "arguments", "eval", "null", "true", "false");
reserved_976;
var munge_table_977 = $$RT.hashMap("-", "_", ":", "_COLON_", "+", "_PLUS_", ">", "_GT_", "<", "_LT_", "=", "_EQ_", "~", "_TILDE_", "!", "_BANG_", "@", "_CIRCA_", "#", "_SHARP_", "'", "_SQUOTE_", "\"", "_DQUOTE_", "%", "_PERCENT_", "^", "_CARET_", "&", "_AMPERSAND_", "*", "_STAR_", "|", "_BAR_", "{", "_LBRACE_", "}", "_RBRACE_", "[", "_LBRACK_", "]", "_RBRACK_", "/", "_SLASH_", "\\", "_BSLASH_", "?", "_QMARK_", ".", "_DOT_");
munge_table_977;
var js_ident_re_978 = new RegExp("^[A-Za-z_$][A-Za-z0-9_$]*$", "");
js_ident_re_978;
var js_path_re_979 = new RegExp("^[A-Za-z_$][A-Za-z0-9_$]*(\\.[A-Za-z_$][A-Za-z0-9_$]*)*$", "");
js_path_re_979;
var munge_char_re_980 = new RegExp("^[A-Za-z0-9_$]$", "");
munge_char_re_980;
var munge_digit_re_981 = new RegExp("^[0-9]", "");
munge_digit_re_981;
var vlq_chars_982 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
vlq_chars_982;
var marker_open_983 = String.fromCharCode(57344);
marker_open_983;
var marker_close_984 = String.fromCharCode(57345);
marker_close_984;
var opt_985 = null;
opt_985;
var munge_name_986 = null;
munge_name_986;
var map_keys_987 = null;
map_keys_987;
var default_refers_988 = null;
default_refers_988;
var create_env_989 = null;
create_env_989;
var snapshot_env_990 = null;
snapshot_env_990;
var restore_env_991 = null;
restore_env_991;
var rt_992 = null;
rt_992;
var loc_of_993 = null;
loc_of_993;
var copy_loc_994 = null;
copy_loc_994;
var located_error_995 = null;
located_error_995;
var with_loc_996 = null;
with_loc_996;
var mark_source_997 = null;
mark_source_997;
var fresh_998 = null;
fresh_998;
var forms_of_999 = null;
forms_of_999;
var special_name_1000 = null;
special_name_1000;
var special_call_QMARK__1001 = null;
special_call_QMARK__1001;
var lookup_local_1002 = null;
lookup_local_1002;
var js_path_QMARK__1003 = null;
js_path_QMARK__1003;
var js_ident_QMARK__1004 = null;
js_ident_QMARK__1004;
var wrap_expr_1005 = null;
wrap_expr_1005;
var prop_access_1006 = null;
prop_access_1006;
var member_expr_1007 = null;
member_expr_1007;
var find_macro_1008 = null;
find_macro_1008;
var expand_form_1009 = null;
expand_form_1009;
var value_def_1010 = null;
value_def_1010;
var import_expr_1011 = null;
import_expr_1011;
var resolve_qualified_1012 = null;
resolve_qualified_1012;
var resolve_symbol_1013 = null;
resolve_symbol_1013;
var emit_number_1014 = null;
emit_number_1014;
var emit_keyword_1015 = null;
emit_keyword_1015;
var emit_symbol_1016 = null;
emit_symbol_1016;
var emit_regex_1017 = null;
emit_regex_1017;
var emit_quoted_1018 = null;
emit_quoted_1018;
var emit_quoted_raw_1019 = null;
emit_quoted_raw_1019;
var compile_js_lit_1020 = null;
compile_js_lit_1020;
var compile_many_1021 = null;
compile_many_1021;
var compile_expr_1022 = null;
compile_expr_1022;
var compile_expr_expanded_1023 = null;
compile_expr_expanded_1023;
var compile_call_1024 = null;
compile_call_1024;
var compile_special_1025 = null;
compile_special_1025;
var compile_if_expr_1026 = null;
compile_if_expr_1026;
var compile_do_expr_1027 = null;
compile_do_expr_1027;
var compile_body_expr_1028 = null;
compile_body_expr_1028;
var with_locals_1029 = null;
with_locals_1029;
var bind_pairs_1030 = null;
bind_pairs_1030;
var compile_bindings_1031 = null;
compile_bindings_1031;
var compile_loop_1032 = null;
compile_loop_1032;
var compile_tail_1033 = null;
compile_tail_1033;
var compile_tail_body_1034 = null;
compile_tail_body_1034;
var compile_if_tail_1035 = null;
compile_if_tail_1035;
var compile_do_tail_1036 = null;
compile_do_tail_1036;
var compile_let_tail_1037 = null;
compile_let_tail_1037;
var compile_recur_1038 = null;
compile_recur_1038;
var parse_params_1039 = null;
parse_params_1039;
var parse_fn_1040 = null;
parse_fn_1040;
var arity_label_1041 = null;
arity_label_1041;
var compile_fn_1042 = null;
compile_fn_1042;
var compile_fixed_header_1043 = null;
compile_fixed_header_1043;
var compile_arity_function_1044 = null;
compile_arity_function_1044;
var compile_arity_branch_1045 = null;
compile_arity_branch_1045;
var compile_multi_arity_1046 = null;
compile_multi_arity_1046;
var private_sym_QMARK__1047 = null;
private_sym_QMARK__1047;
var emit_var_1048 = null;
emit_var_1048;
var compile_def_1049 = null;
compile_def_1049;
var compile_defmacro_1050 = null;
compile_defmacro_1050;
var sym_ns_name_1051 = null;
sym_ns_name_1051;
var unquote_spec_1052 = null;
unquote_spec_1052;
var array_has_QMARK__1053 = null;
array_has_QMARK__1053;
var unique_resolved_1054 = null;
unique_resolved_1054;
var infer_roots_1055 = null;
infer_roots_1055;
var ns_candidates_1056 = null;
ns_candidates_1056;
var find_ns_file_1057 = null;
find_ns_file_1057;
var ns_out_file_1058 = null;
ns_out_file_1058;
var compile_dependency_1059 = null;
compile_dependency_1059;
var finish_require_1060 = null;
finish_require_1060;
var refer_names_1061 = null;
refer_names_1061;
var refer_defs_1062 = null;
refer_defs_1062;
var refer_macro_names_1063 = null;
refer_macro_names_1063;
var load_require_1064 = null;
load_require_1064;
var apply_refer_clojure_1065 = null;
apply_refer_clojure_1065;
var compile_ns_1066 = null;
compile_ns_1066;
var compile_dot_method_1067 = null;
compile_dot_method_1067;
var compile_dot_1068 = null;
compile_dot_1068;
var compile_new_1069 = null;
compile_new_1069;
var assign_target_1070 = null;
assign_target_1070;
var compile_set_1071 = null;
compile_set_1071;
var compile_try_1072 = null;
compile_try_1072;
var catch_type_1073 = null;
catch_type_1073;
var compile_top_form_1074 = null;
compile_top_form_1074;
var compile_program_1075 = null;
compile_program_1075;
var rel_import_1076 = null;
rel_import_1076;
var emit_exports_1077 = null;
emit_exports_1077;
var encode_vlq_1078 = null;
encode_vlq_1078;
var decode_markers_1079 = null;
decode_markers_1079;
var encode_mappings_1080 = null;
encode_mappings_1080;
var emit_module_1081 = null;
emit_module_1081;
var write_module_1082 = null;
write_module_1082;
var join_with_1083 = null;
join_with_1083;
var execute_1084 = null;
execute_1084;
var transpile_1085 = null;
transpile_1085;
var compile_file_1086 = null;
compile_file_1086;
join_with_1083 = (function join_with_1087(sep_1088, parts_1089) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "join-with");
while (true) {
return parts_1089.join(sep_1088);
}
});
join_with_1083;
opt_985 = (function opt_1090(options_1091, kw_1092, js_key_1093) {
if (arguments.length !== 3) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "opt");
while (true) {
if ($$RT.truthy($$RT.isNil(options_1091))) {
return null;
} else {
if ($$RT.truthy($$RT.isMap(options_1091))) {
return $$RT.get(options_1091, kw_1092);
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
return $$RT.aget(options_1091, js_key_1093);
} else {
return null;
}
}
}
}
});
opt_985;
munge_name_986 = (function munge_name_1094(text_1095) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "munge-name");
while (true) {
{
const chars_1097 = Array.from((() => {
const or__108_1096 = text_1095;
return ($$RT.truthy(or__108_1096) ? (or__108_1096) : (""));
})());
const out_1098 = new Array();
(() => {
let i_1099 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1099, $$RT.alength(chars_1097)))) {
(() => {
const ch_1100 = $$RT.aget(chars_1097, i_1099);
const mapped_1101 = $$RT.get(munge_table_977, ch_1100);
return ($$RT.truthy($$RT.isSome(mapped_1101)) ? (out_1098.push(mapped_1101)) : (($$RT.truthy(munge_char_re_980.test(ch_1100)) ? (out_1098.push(ch_1100)) : (($$RT.truthy($$RT.keyword("else")) ? (out_1098.push($$RT.str("_", (ch_1100.codePointAt(0)).toString(16), "_"))) : (null))))));
})();
const recur_1102 = $$RT.inc(i_1099);
i_1099 = recur_1102;
continue;
} else {
return null;
}
}
})();
{
const joined_1103 = out_1098.join("");
if ($$RT.truthy((() => {
const or__109_1104 = $$RT.eq(joined_1103, "");
return ($$RT.truthy(or__109_1104) ? (or__109_1104) : ((() => {
const or__110_1105 = $$RT.contains(reserved_976, joined_1103);
return ($$RT.truthy(or__110_1105) ? (or__110_1105) : (munge_digit_re_981.test(joined_1103)));
})()));
})())) {
return $$RT.str(joined_1103, "$");
} else {
return joined_1103;
}
}
}
}
});
munge_name_986;
map_keys_987 = (function map_keys_1106(table_1107) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "map-keys");
while (true) {
{
const out_1108 = new Array();
(() => {
let s_1109 = $$RT.seq(table_1107);
while (true) {
if ($$RT.truthy(s_1109)) {
out_1108.push($$RT.nth($$RT.first(s_1109), 0));
const recur_1110 = $$RT.next(s_1109);
s_1109 = recur_1110;
continue;
} else {
return null;
}
}
})();
return out_1108;
}
}
});
map_keys_987;
default_refers_988 = (function default_refers_1111() {
if (arguments.length !== 0) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "default-refers");
while (true) {
{
const refers_1112 = new Map();
const names_1114 = map_keys_987(clj_lisp_registry_1113.core_fns);
(() => {
let i_1115 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1115, $$RT.alength(names_1114)))) {
(() => {
const sym_name_1116 = $$RT.aget(names_1114, i_1115);
return refers_1112.set(sym_name_1116, ({ns: "cljs.core", name: sym_name_1116}));
})();
const recur_1117 = $$RT.inc(i_1115);
i_1115 = recur_1117;
continue;
} else {
return null;
}
}
})();
return refers_1112;
}
}
});
default_refers_988;
create_env_989 = (function create_env_1118() {
if (arguments.length < 0) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "create-env");
let args_1119 = $$RT.seq(Array.prototype.slice.call(arguments, 0));
while (true) {
{
const options_1121 = (() => {
const or__111_1120 = $$RT.first(args_1119);
return ($$RT.truthy(or__111_1120) ? (or__111_1120) : (({})));
})();
const paths_1122 = opt_985(options_1121, $$RT.keyword("source-paths"), "sourcePaths");
const given_vars_1123 = opt_985(options_1121, $$RT.keyword("vars"), "vars");
return ({ns: "user", moduleNs: "user", aliases: new Map(), refers: default_refers_988(), defs: new Map(), macros: new Map(), builtinMacros: clj_lisp_macros_1124.builtin_macros(), locals: new Array(), loopStack: new Array(), uid: 0, unit: 1, nextUnit: 1, mode: (() => {
const or__112_1125 = opt_985(options_1121, $$RT.keyword("mode"), "mode");
return ($$RT.truthy(or__112_1125) ? (or__112_1125) : ("eval"));
})(), rtOverride: null, statements: new Array(), imports: new Array(), definedHere: new Array(), vars: (() => {
const or__113_1126 = given_vars_1123;
return ($$RT.truthy(or__113_1126) ? (or__113_1126) : (({})));
})(), compiledNs: new Set(), compiling: new Set(), sourcePaths: ($$RT.truthy(paths_1122) ? (clj_lisp_util_1127.to_array(paths_1122)) : ([process.cwd()])), outDir: opt_985(options_1121, $$RT.keyword("out-dir"), "outDir"), file: opt_985(options_1121, $$RT.keyword("file"), "file"), nsFiles: new Map(), locs: new Array(), source: null, loc: null, locForm: null});
}
}
});
create_env_989;
snapshot_env_990 = (function snapshot_env_1128(env_1129) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "snapshot-env");
while (true) {
return ({ns: env_1129.ns, moduleNs: env_1129.moduleNs, aliases: new Map(env_1129.aliases), refers: new Map(env_1129.refers), defs: new Map(env_1129.defs), macros: new Map(env_1129.macros), statements: (env_1129.statements).slice(), imports: (env_1129.imports).slice(), definedHere: (env_1129.definedHere).slice(), compiledNs: new Set(env_1129.compiledNs), nsFiles: new Map(env_1129.nsFiles), uid: env_1129.uid, unit: env_1129.unit, nextUnit: env_1129.nextUnit, file: env_1129.file, outDir: env_1129.outDir, mode: env_1129.mode, sourcePaths: (env_1129.sourcePaths).slice(), locs: (env_1129.locs).slice(), source: env_1129.source, loc: env_1129.loc, locForm: env_1129.locForm});
}
});
snapshot_env_990;
restore_env_991 = (function restore_env_1130(env_1131, snap_1132) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "restore-env");
while (true) {
(env_1131.ns = snap_1132.ns);
(env_1131.moduleNs = snap_1132.moduleNs);
(env_1131.aliases = snap_1132.aliases);
(env_1131.refers = snap_1132.refers);
(env_1131.defs = snap_1132.defs);
(env_1131.macros = snap_1132.macros);
(env_1131.statements = snap_1132.statements);
(env_1131.imports = snap_1132.imports);
(env_1131.definedHere = snap_1132.definedHere);
(env_1131.compiledNs = snap_1132.compiledNs);
(env_1131.nsFiles = snap_1132.nsFiles);
(env_1131.uid = snap_1132.uid);
(env_1131.unit = snap_1132.unit);
(env_1131.nextUnit = snap_1132.nextUnit);
(env_1131.file = snap_1132.file);
(env_1131.outDir = snap_1132.outDir);
(env_1131.mode = snap_1132.mode);
(env_1131.sourcePaths = snap_1132.sourcePaths);
(env_1131.locs = snap_1132.locs);
(env_1131.source = snap_1132.source);
(env_1131.loc = snap_1132.loc);
return (env_1131.locForm = snap_1132.locForm);
}
});
restore_env_991;
rt_992 = (function rt_1133(env_1134) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "rt");
while (true) {
{
const or__114_1135 = env_1134.rtOverride;
if ($$RT.truthy(or__114_1135)) {
return or__114_1135;
} else {
if ($$RT.truthy($$RT.eq(env_1134.mode, "module"))) {
return "$$RT";
} else {
return "rt";
}
}
}
}
});
rt_992;
loc_of_993 = (function loc_of_1136(form_1137) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "loc-of");
while (true) {
{
const m_1138 = $$RT.meta(form_1137);
if ($$RT.truthy($$RT.isMap(m_1138))) {
{
const line_1139 = $$RT.get(m_1138, $$RT.keyword("line"));
const column_1140 = $$RT.get(m_1138, $$RT.keyword("column"));
if ($$RT.truthy($$RT.isNumber(line_1139))) {
return ({line: line_1139, column: ($$RT.truthy($$RT.isNumber(column_1140)) ? (column_1140) : (1))});
} else {
return null;
}
}
} else {
return null;
}
}
}
});
loc_of_993;
copy_loc_994 = (function copy_loc_1141(from_1142, to_1143) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "copy-loc");
while (true) {
{
const loc_1144 = loc_of_993(from_1142);
if ($$RT.truthy((() => {
const or__115_1145 = $$RT.isNil(loc_1144);
return ($$RT.truthy(or__115_1145) ? (or__115_1145) : ((() => {
const or__116_1146 = $$RT.isNil(to_1143);
return ($$RT.truthy(or__116_1146) ? (or__116_1146) : ((() => {
const or__117_1147 = $$RT.not(clj_lisp_util_1127.can_meta_QMARK_(to_1143));
return ($$RT.truthy(or__117_1147) ? (or__117_1147) : (loc_of_993(to_1143)));
})()));
})()));
})())) {
return to_1143;
} else {
{
const m_1148 = $$RT.meta(to_1143);
const base_1149 = ($$RT.truthy($$RT.isMap(m_1148)) ? (m_1148) : ($$RT.hashMap()));
return $$RT.withMeta(to_1143, $$RT.assoc(base_1149, $$RT.keyword("line"), loc_1144.line, $$RT.keyword("column"), loc_1144.column));
}
}
}
}
});
copy_loc_994;
located_error_995 = (function located_error_1150(env_1151, form_1152, error_1153) {
if (arguments.length !== 3) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "located-error");
while (true) {
if ($$RT.truthy((() => {
const and__118_1154 = error_1153;
return ($$RT.truthy(and__118_1154) ? (error_1153.located) : (and__118_1154));
})())) {
throw error_1153;
} else {
{
const own_1155 = ($$RT.truthy($$RT.isSome(form_1152)) ? (loc_of_993(form_1152)) : (null));
const loc_1157 = (() => {
const or__119_1156 = own_1155;
return ($$RT.truthy(or__119_1156) ? (or__119_1156) : (env_1151.loc));
})();
if ($$RT.truthy((() => {
const or__120_1158 = $$RT.isNil(error_1153);
return ($$RT.truthy(or__120_1158) ? (or__120_1158) : ($$RT.isNil(loc_1157)));
})())) {
throw error_1153;
} else {
{
const file_1160 = (() => {
const or__121_1159 = env_1151.file;
return ($$RT.truthy(or__121_1159) ? (or__121_1159) : ("<repl>"));
})();
const shown_1162 = ($$RT.truthy(own_1155) ? (form_1152) : ((() => {
const or__122_1161 = env_1151.locForm;
return ($$RT.truthy(or__122_1161) ? (or__122_1161) : (form_1152));
})()));
const wrapped_1163 = new Error($$RT.str(file_1160, ":", loc_1157.line, ":", loc_1157.column, ": ", error_1153.message, "\n  ", $$RT.prStr(shown_1162)));
(wrapped_1163.located = true);
(wrapped_1163.cause = error_1153);
throw wrapped_1163;
}
}
}
}
}
});
located_error_995;
with_loc_996 = (function with_loc_1164(env_1165, form_1166, f_1167) {
if (arguments.length !== 3) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "with-loc");
while (true) {
{
const own_1168 = loc_of_993(form_1166);
const prev_loc_1169 = env_1165.loc;
const prev_form_1170 = env_1165.locForm;
($$RT.truthy(own_1168) ? ((() => {
(env_1165.loc = own_1168);
return (env_1165.locForm = form_1166);
})()) : (null));
return (() => {
try {
return f_1167(own_1168);
} catch (e_1171) {
if (e_1171 instanceof Error) {
const error_1172 = e_1171;
return located_error_995(env_1165, form_1166, error_1172);
}
throw e_1171;
} finally {
(env_1165.loc = prev_loc_1169);
(env_1165.locForm = prev_form_1170);
}
})();
}
}
});
with_loc_996;
mark_source_997 = (function mark_source_1173(env_1174, loc_1175, code_1176) {
if (arguments.length !== 3) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "mark-source");
while (true) {
if ($$RT.truthy((() => {
const or__123_1177 = $$RT.isNil(loc_1175);
return ($$RT.truthy(or__123_1177) ? (or__123_1177) : ((() => {
const or__124_1178 = $$RT.notEq(env_1174.mode, "module");
return ($$RT.truthy(or__124_1178) ? (or__124_1178) : ((() => {
const or__125_1179 = $$RT.not(env_1174.file);
return ($$RT.truthy(or__125_1179) ? (or__125_1179) : (env_1174.rtOverride));
})()));
})()));
})())) {
return code_1176;
} else {
{
const id_1180 = $$RT.alength(env_1174.locs);
(env_1174.locs).push(loc_1175);
return $$RT.str(marker_open_983, id_1180, marker_close_984, code_1176);
}
}
}
});
mark_source_997;
fresh_998 = (function fresh_1181(env_1182, prefix_1183) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fresh");
while (true) {
(env_1182.uid = $$RT.inc(env_1182.uid));
return $$RT.str(munge_name_986(($$RT.truthy((() => {
const or__126_1184 = $$RT.isNil(prefix_1183);
return ($$RT.truthy(or__126_1184) ? (or__126_1184) : ($$RT.eq(prefix_1183, "")));
})()) ? ("G") : (prefix_1183))), "_", env_1182.uid);
}
});
fresh_998;
forms_of_999 = (function forms_of_1185(form_1186) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "forms-of");
while (true) {
return clj_lisp_util_1127.to_array(clj_lisp_util_1127.realize(form_1186));
}
});
forms_of_999;
special_name_1000 = (function special_name_1187(sym_1188) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "special-name");
while (true) {
if ($$RT.truthy((() => {
const and__127_1189 = $$RT.isSymbol(sym_1188);
return ($$RT.truthy(and__127_1189) ? ((() => {
const and__128_1190 = $$RT.isNil($$RT.namespace_(sym_1188));
return ($$RT.truthy(and__128_1190) ? ($$RT.contains(clj_lisp_registry_1113.specials, $$RT.name_(sym_1188))) : (and__128_1190));
})()) : (and__127_1189));
})())) {
return $$RT.name_(sym_1188);
} else {
return null;
}
}
});
special_name_1000;
special_call_QMARK__1001 = (function special_call_QMARK__1191(form_1192, sym_name_1193) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "special-call?");
while (true) {
{
const value_1194 = clj_lisp_util_1127.realize(form_1192);
{
const and__129_1195 = clj_lisp_util_1127.call_form_QMARK_(value_1194);
if ($$RT.truthy(and__129_1195)) {
return $$RT.eq(special_name_1000($$RT.aget(forms_of_999(value_1194), 0)), sym_name_1193);
} else {
return and__129_1195;
}
}
}
}
});
special_call_QMARK__1001;
lookup_local_1002 = (function lookup_local_1196(env_1197, sym_name_1198) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "lookup-local");
while (true) {
return (() => {
let i_1199 = $$RT.dec($$RT.alength(env_1197.locals));
while (true) {
if ($$RT.truthy($$RT.gte(i_1199, 0))) {
{
const found_1200 = ($$RT.aget(env_1197.locals, i_1199)).get(sym_name_1198);
if ($$RT.truthy(found_1200)) {
return found_1200;
} else {
const recur_1201 = $$RT.dec(i_1199);
i_1199 = recur_1201;
continue;
}
}
} else {
return null;
}
}
})();
}
});
lookup_local_1002;
js_path_QMARK__1003 = (function js_path_QMARK__1202(text_1203) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "js-path?");
while (true) {
return js_path_re_979.test(text_1203);
}
});
js_path_QMARK__1003;
js_ident_QMARK__1004 = (function js_ident_QMARK__1204(text_1205) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "js-ident?");
while (true) {
return js_ident_re_978.test(text_1205);
}
});
js_ident_QMARK__1004;
wrap_expr_1005 = (function wrap_expr_1206(expr_1207) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "wrap-expr");
while (true) {
if ($$RT.truthy(js_path_QMARK__1003(expr_1207))) {
return expr_1207;
} else {
return $$RT.str("(", expr_1207, ")");
}
}
});
wrap_expr_1005;
prop_access_1006 = (function prop_access_1208(member_1209) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "prop-access");
while (true) {
if ($$RT.truthy(js_ident_QMARK__1004(member_1209))) {
return $$RT.str(".", member_1209);
} else {
return $$RT.str("[", JSON.stringify(member_1209), "]");
}
}
});
prop_access_1006;
member_expr_1007 = (function member_expr_1210(obj_expr_1211, member_1212, call_args_1213) {
if (arguments.length !== 3) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "member-expr");
while (true) {
{
const obj_1214 = wrap_expr_1005(obj_expr_1211);
const access_1215 = prop_access_1006(member_1212);
if ($$RT.truthy($$RT.isNil(call_args_1213))) {
return $$RT.str(obj_1214, access_1215);
} else {
return $$RT.str(obj_1214, access_1215, "(", join_with_1083(", ", call_args_1213), ")");
}
}
}
});
member_expr_1007;
find_macro_1008 = (function find_macro_1216(env_1217, sym_1218) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "find-macro");
while (true) {
if ($$RT.truthy($$RT.not($$RT.isSymbol(sym_1218)))) {
return null;
} else {
if ($$RT.truthy((() => {
const and__130_1219 = $$RT.isNil($$RT.namespace_(sym_1218));
return ($$RT.truthy(and__130_1219) ? ((() => {
const or__131_1220 = special_name_1000(sym_1218);
return ($$RT.truthy(or__131_1220) ? (or__131_1220) : (($$RT.name_(sym_1218)).startsWith(".")));
})()) : (and__130_1219));
})())) {
return null;
} else {
if ($$RT.truthy((() => {
const and__132_1221 = $$RT.isNil($$RT.namespace_(sym_1218));
return ($$RT.truthy(and__132_1221) ? (lookup_local_1002(env_1217, $$RT.name_(sym_1218))) : (and__132_1221));
})())) {
return null;
} else {
if ($$RT.truthy($$RT.namespace_(sym_1218))) {
{
const ns_name_1223 = (() => {
const or__133_1222 = (env_1217.aliases).get($$RT.namespace_(sym_1218));
return ($$RT.truthy(or__133_1222) ? (or__133_1222) : ($$RT.namespace_(sym_1218)));
})();
if ($$RT.truthy((() => {
const or__134_1224 = $$RT.eq(ns_name_1223, "cljs.core");
return ($$RT.truthy(or__134_1224) ? (or__134_1224) : ($$RT.eq(ns_name_1223, "clojure.core")));
})())) {
return (env_1217.builtinMacros).get($$RT.name_(sym_1218));
} else {
return (env_1217.macros).get($$RT.str(ns_name_1223, "/", $$RT.name_(sym_1218)));
}
}
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
{
const local_key_1225 = $$RT.str(env_1217.ns, "/", $$RT.name_(sym_1218));
if ($$RT.truthy((env_1217.macros).has(local_key_1225))) {
return (env_1217.macros).get(local_key_1225);
} else {
if ($$RT.truthy((() => {
const and__135_1226 = (env_1217.defs).has(local_key_1225);
return ($$RT.truthy(and__135_1226) ? ($$RT.not(((env_1217.defs).get(local_key_1225)).macro)) : (and__135_1226));
})())) {
return null;
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
{
const ref_1227 = (env_1217.refers).get($$RT.name_(sym_1218));
if ($$RT.truthy(ref_1227)) {
{
const referred_1228 = (env_1217.macros).get($$RT.str(ref_1227.ns, "/", ref_1227.name));
if ($$RT.truthy(referred_1228)) {
return referred_1228;
} else {
if ($$RT.truthy((() => {
const or__136_1229 = $$RT.eq(ref_1227.ns, "cljs.core");
return ($$RT.truthy(or__136_1229) ? (or__136_1229) : ($$RT.eq(ref_1227.ns, "clojure.core")));
})())) {
return (env_1217.builtinMacros).get(ref_1227.name);
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
return null;
} else {
return null;
}
}
}
}
} else {
return (env_1217.builtinMacros).get($$RT.name_(sym_1218));
}
}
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
}
}
}
}
});
find_macro_1008;
expand_form_1009 = (function expand_form_1230(env_1231, form_1232) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "expand-form");
while (true) {
{
const origin_1233 = clj_lisp_util_1127.realize(form_1232);
return (() => {
let i_1234 = 0;
let current_1235 = origin_1233;
while (true) {
if ($$RT.truthy($$RT.not(clj_lisp_util_1127.call_form_QMARK_(current_1235)))) {
return copy_loc_994(origin_1233, current_1235);
} else {
if ($$RT.truthy($$RT.gte(i_1234, 128))) {
throw new Error($$RT.str("Macro expansion exceeded 128 iterations: ", $$RT.prStr(form_1232)));
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
{
const head_1236 = $$RT.aget(forms_of_999(current_1235), 0);
const macro_1237 = find_macro_1008(env_1231, head_1236);
if ($$RT.truthy(macro_1237)) {
{
const next_form_1238 = clj_lisp_util_1127.realize(macro_1237(current_1235));
if ($$RT.truthy($$RT.identical(next_form_1238, current_1235))) {
return current_1235;
} else {
const recur_1239 = $$RT.inc(i_1234);
const recur_1240 = next_form_1238;
i_1234 = recur_1239;
current_1235 = recur_1240;
continue;
}
}
} else {
return copy_loc_994(origin_1233, current_1235);
}
}
} else {
return null;
}
}
}
}
})();
}
}
});
expand_form_1009;
value_def_1010 = (function value_def_1241(env_1242, var_info_1243) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "value-def");
while (true) {
($$RT.truthy(var_info_1243.macro) ? ((() => { throw new Error($$RT.str("Can't take the value of macro ", var_info_1243.ns, "/", var_info_1243.name)); })()) : (null));
if ($$RT.truthy((() => {
const or__137_1244 = env_1242.rtOverride;
return ($$RT.truthy(or__137_1244) ? (or__137_1244) : ($$RT.notEq(env_1242.mode, "module")));
})())) {
if ($$RT.truthy((() => {
const and__138_1245 = $$RT.not(env_1242.rtOverride);
return ($$RT.truthy(and__138_1245) ? ((() => {
const and__139_1246 = var_info_1243.js;
return ($$RT.truthy(and__139_1246) ? ($$RT.eq(var_info_1243.unit, env_1242.unit)) : (and__139_1246));
})()) : (and__138_1245));
})())) {
return var_info_1243.js;
} else {
return $$RT.str("vars[", JSON.stringify($$RT.str(var_info_1243.ns, "/", var_info_1243.name)), "]");
}
} else {
if ($$RT.truthy((() => {
const and__140_1247 = var_info_1243.js;
return ($$RT.truthy(and__140_1247) ? ($$RT.eq(var_info_1243.unit, env_1242.unit)) : (and__140_1247));
})())) {
return var_info_1243.js;
} else {
return import_expr_1011(env_1242, var_info_1243.ns, var_info_1243.exportName);
}
}
}
});
value_def_1010;
import_expr_1011 = (function import_expr_1248(env_1249, ns_name_1250, export_name_1251) {
if (arguments.length !== 3) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "import-expr");
while (true) {
{
const found_1255 = (() => {
let i_1252 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1252, $$RT.alength(env_1249.imports)))) {
{
const item_1253 = $$RT.aget(env_1249.imports, i_1252);
if ($$RT.truthy($$RT.eq(item_1253.ns, ns_name_1250))) {
return item_1253;
} else {
const recur_1254 = $$RT.inc(i_1252);
i_1252 = recur_1254;
continue;
}
}
} else {
return null;
}
}
})();
const dep_1258 = ($$RT.truthy(found_1255) ? (found_1255) : ((() => {
const file_1256 = (env_1249.nsFiles).get(ns_name_1250);
return (() => {
($$RT.truthy(file_1256) ? (null) : ((() => { throw new Error($$RT.str("Namespace is not loaded: ", ns_name_1250)); })()));
return (() => {
const created_1257 = ({ns: ns_name_1250, file: file_1256, local: fresh_998(env_1249, ns_name_1250.replaceAll(".", "_"))});
return (() => {
(env_1249.imports).push(created_1257);
return created_1257;
})();
})();
})();
})()));
return $$RT.str(dep_1258.local, ".", export_name_1251);
}
}
});
import_expr_1011;
resolve_qualified_1012 = (function resolve_qualified_1259(env_1260, ns_name_1261, sym_name_1262) {
if (arguments.length !== 3) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "resolve-qualified");
while (true) {
if ($$RT.truthy((() => {
const or__141_1263 = $$RT.eq(ns_name_1261, "cljs.core");
return ($$RT.truthy(or__141_1263) ? (or__141_1263) : ($$RT.eq(ns_name_1261, "clojure.core")));
})())) {
if ($$RT.truthy($$RT.contains(clj_lisp_registry_1113.core_fns, sym_name_1262))) {
return $$RT.str(rt_992(env_1260), ".", $$RT.get(clj_lisp_registry_1113.core_fns, sym_name_1262));
} else {
if ($$RT.truthy((env_1260.builtinMacros).has(sym_name_1262))) {
throw new Error($$RT.str("Can't take the value of macro ", sym_name_1262));
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
throw new Error($$RT.str("Unable to resolve symbol: ", ns_name_1261, "/", sym_name_1262));
} else {
return null;
}
}
}
} else {
if ($$RT.truthy($$RT.eq(clj_lisp_registry_1113.builtin_runtime_ns(ns_name_1261), "clojure_string"))) {
{
const mapped_1264 = $$RT.get(clj_lisp_registry_1113.string_fns, sym_name_1262);
if ($$RT.truthy(mapped_1264)) {
return $$RT.str(rt_992(env_1260), ".clojure_string.", mapped_1264);
} else {
throw new Error($$RT.str("No such var: ", ns_name_1261, "/", sym_name_1262));
}
}
} else {
if ($$RT.truthy($$RT.eq(clj_lisp_registry_1113.builtin_runtime_ns(ns_name_1261), "clojure_set"))) {
{
const mapped_1265 = $$RT.get(clj_lisp_registry_1113.set_fns, sym_name_1262);
if ($$RT.truthy(mapped_1265)) {
return $$RT.str(rt_992(env_1260), ".clojure_set.", mapped_1265);
} else {
throw new Error($$RT.str("No such var: ", ns_name_1261, "/", sym_name_1262));
}
}
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
{
const var_info_1266 = (env_1260.defs).get($$RT.str(ns_name_1261, "/", sym_name_1262));
if ($$RT.truthy(var_info_1266)) {
return value_def_1010(env_1260, var_info_1266);
} else {
throw new Error($$RT.str("Unable to resolve symbol: ", ns_name_1261, "/", sym_name_1262));
}
}
} else {
return null;
}
}
}
}
}
});
resolve_qualified_1012;
resolve_symbol_1013 = (function resolve_symbol_1267(env_1268, sym_1269) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "resolve-symbol");
while (true) {
($$RT.truthy($$RT.isSymbol(sym_1269)) ? (null) : ((() => { throw new Error($$RT.str("Not a symbol: ", $$RT.prStr(sym_1269))); })()));
if ($$RT.truthy($$RT.eq($$RT.namespace_(sym_1269), "js"))) {
{
const raw_1270 = $$RT.name_(sym_1269);
const ctor_1271 = raw_1270.endsWith(".");
const js_name_1272 = ($$RT.truthy(ctor_1271) ? (raw_1270.slice(0, $$RT.dec($$RT.alength(raw_1270)))) : (raw_1270));
($$RT.truthy(js_path_QMARK__1003(js_name_1272)) ? (null) : ((() => { throw new Error($$RT.str("Invalid JavaScript name: js/", raw_1270)); })()));
return ({expr: js_name_1272, ctor: ctor_1271});
}
} else {
if ($$RT.truthy(special_name_1000(sym_1269))) {
throw new Error($$RT.str("Can't take the value of special form ", $$RT.name_(sym_1269)));
} else {
if ($$RT.truthy($$RT.isNil($$RT.namespace_(sym_1269)))) {
{
const local_1273 = lookup_local_1002(env_1268, $$RT.name_(sym_1269));
if ($$RT.truthy(local_1273)) {
return ({expr: local_1273.js, ctor: false});
} else {
{
const own_1274 = (env_1268.defs).get($$RT.str(env_1268.ns, "/", $$RT.name_(sym_1269)));
if ($$RT.truthy(own_1274)) {
return ({expr: value_def_1010(env_1268, own_1274), ctor: false});
} else {
{
const ref_1275 = (env_1268.refers).get($$RT.name_(sym_1269));
if ($$RT.truthy(ref_1275)) {
return ({expr: resolve_qualified_1012(env_1268, ref_1275.ns, ref_1275.name), ctor: false});
} else {
if ($$RT.truthy((env_1268.builtinMacros).has($$RT.name_(sym_1269)))) {
throw new Error($$RT.str("Can't take the value of macro ", $$RT.name_(sym_1269)));
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
throw new Error($$RT.str("Unable to resolve symbol: ", $$RT.name_(sym_1269)));
} else {
return null;
}
}
}
}
}
}
}
}
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
{
const ns_name_1277 = (() => {
const or__142_1276 = (env_1268.aliases).get($$RT.namespace_(sym_1269));
return ($$RT.truthy(or__142_1276) ? (or__142_1276) : ($$RT.namespace_(sym_1269)));
})();
return ({expr: resolve_qualified_1012(env_1268, ns_name_1277, $$RT.name_(sym_1269)), ctor: false});
}
} else {
return null;
}
}
}
}
}
});
resolve_symbol_1013;
emit_number_1014 = (function emit_number_1278(n_1279) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "emit-number");
while (true) {
if ($$RT.truthy(Number.isNaN(n_1279))) {
return "NaN";
} else {
if ($$RT.truthy($$RT.eq(n_1279, Infinity))) {
return "Infinity";
} else {
if ($$RT.truthy($$RT.eq(n_1279, Number.NEGATIVE_INFINITY))) {
return "-Infinity";
} else {
if ($$RT.truthy(Object.is(n_1279, -0))) {
return "-0";
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
return $$RT.str(n_1279);
} else {
return null;
}
}
}
}
}
}
});
emit_number_1014;
emit_keyword_1015 = (function emit_keyword_1280(env_1281, kw_1282) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "emit-keyword");
while (true) {
if ($$RT.truthy($$RT.namespace_(kw_1282))) {
return $$RT.str(rt_992(env_1281), ".keyword(", JSON.stringify($$RT.namespace_(kw_1282)), ", ", JSON.stringify($$RT.name_(kw_1282)), ")");
} else {
return $$RT.str(rt_992(env_1281), ".keyword(", JSON.stringify($$RT.name_(kw_1282)), ")");
}
}
});
emit_keyword_1015;
emit_symbol_1016 = (function emit_symbol_1283(env_1284, sym_1285) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "emit-symbol");
while (true) {
if ($$RT.truthy($$RT.namespace_(sym_1285))) {
return $$RT.str(rt_992(env_1284), ".symbol(", JSON.stringify($$RT.namespace_(sym_1285)), ", ", JSON.stringify($$RT.name_(sym_1285)), ")");
} else {
return $$RT.str(rt_992(env_1284), ".symbol(", JSON.stringify($$RT.name_(sym_1285)), ")");
}
}
});
emit_symbol_1016;
emit_regex_1017 = (function emit_regex_1286(re_1287) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "emit-regex");
while (true) {
return $$RT.str("new RegExp(", JSON.stringify(re_1287.source), ", ", JSON.stringify(re_1287.flags), ")");
}
});
emit_regex_1017;
emit_quoted_1018 = (function emit_quoted_1288(env_1289, form_1290) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "emit-quoted");
while (true) {
{
const base_1291 = emit_quoted_raw_1019(env_1289, form_1290);
if ($$RT.truthy(clj_lisp_util_1127.can_meta_QMARK_(form_1290))) {
{
const m_1292 = $$RT.meta(form_1290);
if ($$RT.truthy((() => {
const and__143_1293 = $$RT.isMap(m_1292);
return ($$RT.truthy(and__143_1293) ? ($$RT.isPos($$RT.count(m_1292))) : (and__143_1293));
})())) {
{
const kept_1294 = $$RT.dissoc(m_1292, $$RT.keyword("line"), $$RT.keyword("column"));
if ($$RT.truthy($$RT.isZero($$RT.count(kept_1294)))) {
return base_1291;
} else {
return $$RT.str(rt_992(env_1289), ".withMeta(", base_1291, ", ", emit_quoted_1288(env_1289, kept_1294), ")");
}
}
} else {
return base_1291;
}
}
} else {
return base_1291;
}
}
}
});
emit_quoted_1018;
emit_quoted_raw_1019 = (function emit_quoted_raw_1295(env_1296, form_1297) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "emit-quoted-raw");
while (true) {
{
const form_1298 = clj_lisp_util_1127.realize(form_1297);
if ($$RT.truthy($$RT.isNil(form_1298))) {
return "null";
} else {
if ($$RT.truthy((() => {
const or__144_1299 = $$RT.isTrue(form_1298);
return ($$RT.truthy(or__144_1299) ? (or__144_1299) : ($$RT.isFalse(form_1298)));
})())) {
return $$RT.str(form_1298);
} else {
if ($$RT.truthy($$RT.isNumber(form_1298))) {
return emit_number_1014(form_1298);
} else {
if ($$RT.truthy($$RT.isString(form_1298))) {
return JSON.stringify(form_1298);
} else {
if ($$RT.truthy($$RT.isKeyword(form_1298))) {
return emit_keyword_1015(env_1296, form_1298);
} else {
if ($$RT.truthy($$RT.isSymbol(form_1298))) {
return emit_symbol_1016(env_1296, form_1298);
} else {
if ($$RT.truthy($$RT.isChar(form_1298))) {
return $$RT.str(rt_992(env_1296), ".char(", JSON.stringify(form_1298.value), ")");
} else {
if ($$RT.truthy($$RT.isRegexp(form_1298))) {
return emit_regex_1017(form_1298);
} else {
if ($$RT.truthy(clj_lisp_util_1127.js_lit_QMARK_(form_1298))) {
return compile_js_lit_1020(env_1296, form_1298, true);
} else {
if ($$RT.truthy((() => {
const and__145_1300 = $$RT.isList(form_1298);
return ($$RT.truthy(and__145_1300) ? ($$RT.isEmpty(form_1298)) : (and__145_1300));
})())) {
return $$RT.str(rt_992(env_1296), ".list()");
} else {
if ($$RT.truthy($$RT.isVector(form_1298))) {
return $$RT.str(rt_992(env_1296), ".vector(", join_with_1083(", ", (() => {
const items_1301 = clj_lisp_util_1127.to_array(form_1298);
const out_1302 = new Array();
return (() => {
(() => {
let i_1303 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1303, $$RT.alength(items_1301)))) {
out_1302.push(emit_quoted_1018(env_1296, $$RT.aget(items_1301, i_1303)));
const recur_1304 = $$RT.inc(i_1303);
i_1303 = recur_1304;
continue;
} else {
return null;
}
}
})();
return out_1302;
})();
})()), ")");
} else {
if ($$RT.truthy($$RT.isMap(form_1298))) {
return $$RT.str(rt_992(env_1296), ".hashMap(", join_with_1083(", ", (() => {
const out_1305 = new Array();
return (() => {
(() => {
let s_1306 = $$RT.seq(form_1298);
while (true) {
if ($$RT.truthy(s_1306)) {
(() => {
const entry_1307 = $$RT.first(s_1306);
return (() => {
out_1305.push(emit_quoted_1018(env_1296, $$RT.nth(entry_1307, 0)));
return out_1305.push(emit_quoted_1018(env_1296, $$RT.nth(entry_1307, 1)));
})();
})();
const recur_1308 = $$RT.next(s_1306);
s_1306 = recur_1308;
continue;
} else {
return null;
}
}
})();
return out_1305;
})();
})()), ")");
} else {
if ($$RT.truthy($$RT.isSet(form_1298))) {
return $$RT.str(rt_992(env_1296), ".hashSet(", join_with_1083(", ", (() => {
const items_1309 = forms_of_999(form_1298);
const out_1310 = new Array();
return (() => {
(() => {
let i_1311 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1311, $$RT.alength(items_1309)))) {
out_1310.push(emit_quoted_1018(env_1296, $$RT.aget(items_1309, i_1311)));
const recur_1312 = $$RT.inc(i_1311);
i_1311 = recur_1312;
continue;
} else {
return null;
}
}
})();
return out_1310;
})();
})()), ")");
} else {
if ($$RT.truthy(clj_lisp_util_1127.call_form_QMARK_(form_1298))) {
return $$RT.str(rt_992(env_1296), ".list(", join_with_1083(", ", (() => {
const items_1313 = forms_of_999(form_1298);
const out_1314 = new Array();
return (() => {
(() => {
let i_1315 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1315, $$RT.alength(items_1313)))) {
out_1314.push(emit_quoted_1018(env_1296, $$RT.aget(items_1313, i_1315)));
const recur_1316 = $$RT.inc(i_1315);
i_1315 = recur_1316;
continue;
} else {
return null;
}
}
})();
return out_1314;
})();
})()), ")");
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
throw new Error($$RT.str("Cannot quote value: ", $$RT.prStr(form_1298)));
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
emit_quoted_raw_1019;
compile_js_lit_1020 = (function compile_js_lit_1317(env_1318, lit_1319, quoted_1320) {
if (arguments.length !== 3) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-js-lit");
while (true) {
{
const form_1321 = lit_1319.form;
if ($$RT.truthy($$RT.isVector(form_1321))) {
{
const items_1322 = clj_lisp_util_1127.to_array(form_1321);
const out_1323 = new Array();
(() => {
let i_1324 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1324, $$RT.alength(items_1322)))) {
out_1323.push(($$RT.truthy(quoted_1320) ? (emit_quoted_1018(env_1318, $$RT.aget(items_1322, i_1324))) : (compile_expr_1022(env_1318, $$RT.aget(items_1322, i_1324)))));
const recur_1325 = $$RT.inc(i_1324);
i_1324 = recur_1325;
continue;
} else {
return null;
}
}
})();
return $$RT.str("[", join_with_1083(", ", out_1323), "]");
}
} else {
if ($$RT.truthy($$RT.isMap(form_1321))) {
{
const props_1326 = new Array();
(() => {
let s_1327 = $$RT.seq(form_1321);
while (true) {
if ($$RT.truthy(s_1327)) {
(() => {
const entry_1328 = $$RT.first(s_1327);
const k_1329 = $$RT.nth(entry_1328, 0);
const v_1330 = $$RT.nth(entry_1328, 1);
const val_1331 = ($$RT.truthy(quoted_1320) ? (emit_quoted_1018(env_1318, v_1330)) : (compile_expr_1022(env_1318, v_1330)));
return ($$RT.truthy((() => {
const or__146_1332 = $$RT.isString(k_1329);
return ($$RT.truthy(or__146_1332) ? (or__146_1332) : ($$RT.isKeyword(k_1329)));
})()) ? ((() => {
const text_1333 = ($$RT.truthy($$RT.isKeyword(k_1329)) ? ($$RT.name_(k_1329)) : (k_1329));
return ($$RT.truthy(js_ident_QMARK__1004(text_1333)) ? (props_1326.push($$RT.str(text_1333, ": ", val_1331))) : (props_1326.push($$RT.str("[", JSON.stringify(text_1333), "]: ", val_1331))));
})()) : ((() => {
const key_expr_1334 = ($$RT.truthy(quoted_1320) ? (emit_quoted_1018(env_1318, k_1329)) : (compile_expr_1022(env_1318, k_1329)));
return props_1326.push($$RT.str("[", key_expr_1334, "]: ", val_1331));
})()));
})();
const recur_1335 = $$RT.next(s_1327);
s_1327 = recur_1335;
continue;
} else {
return null;
}
}
})();
return $$RT.str("({", join_with_1083(", ", props_1326), "})");
}
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
throw new Error("#js expects a vector or a map");
} else {
return null;
}
}
}
}
}
});
compile_js_lit_1020;
compile_many_1021 = (function compile_many_1336(env_1337, forms_1338) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-many");
while (true) {
{
const out_1339 = new Array();
(() => {
let i_1340 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1340, $$RT.alength(forms_1338)))) {
out_1339.push(compile_expr_1022(env_1337, $$RT.aget(forms_1338, i_1340)));
const recur_1341 = $$RT.inc(i_1340);
i_1340 = recur_1341;
continue;
} else {
return null;
}
}
})();
return out_1339;
}
}
});
compile_many_1021;
compile_expr_1022 = (function compile_expr_1342(env_1343, form_1344) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-expr");
while (true) {
{
const raw_1345 = clj_lisp_util_1127.realize(form_1344);
return with_loc_996(env_1343, raw_1345, (function fn_1346(own_1347) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn");
while (true) {
{
const expanded_1348 = expand_form_1009(env_1343, raw_1345);
return mark_source_997(env_1343, (() => {
const or__147_1349 = own_1347;
return ($$RT.truthy(or__147_1349) ? (or__147_1349) : (loc_of_993(expanded_1348)));
})(), compile_expr_expanded_1023(env_1343, expanded_1348));
}
}
}));
}
}
});
compile_expr_1022;
compile_expr_expanded_1023 = (function compile_expr_expanded_1350(env_1351, form_1352) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-expr-expanded");
while (true) {
if ($$RT.truthy($$RT.isNil(form_1352))) {
return "null";
} else {
if ($$RT.truthy((() => {
const or__148_1353 = $$RT.isTrue(form_1352);
return ($$RT.truthy(or__148_1353) ? (or__148_1353) : ($$RT.isFalse(form_1352)));
})())) {
return $$RT.str(form_1352);
} else {
if ($$RT.truthy($$RT.isNumber(form_1352))) {
return emit_number_1014(form_1352);
} else {
if ($$RT.truthy($$RT.isString(form_1352))) {
return JSON.stringify(form_1352);
} else {
if ($$RT.truthy($$RT.isKeyword(form_1352))) {
return emit_keyword_1015(env_1351, form_1352);
} else {
if ($$RT.truthy($$RT.isSymbol(form_1352))) {
return (resolve_symbol_1013(env_1351, form_1352)).expr;
} else {
if ($$RT.truthy($$RT.isChar(form_1352))) {
return $$RT.str(rt_992(env_1351), ".char(", JSON.stringify(form_1352.value), ")");
} else {
if ($$RT.truthy($$RT.isRegexp(form_1352))) {
return emit_regex_1017(form_1352);
} else {
if ($$RT.truthy(clj_lisp_util_1127.js_lit_QMARK_(form_1352))) {
return compile_js_lit_1020(env_1351, form_1352, false);
} else {
if ($$RT.truthy($$RT.isVector(form_1352))) {
return $$RT.str(rt_992(env_1351), ".vector(", join_with_1083(", ", compile_many_1021(env_1351, clj_lisp_util_1127.to_array(form_1352))), ")");
} else {
if ($$RT.truthy($$RT.isMap(form_1352))) {
return $$RT.str(rt_992(env_1351), ".hashMap(", join_with_1083(", ", (() => {
const out_1354 = new Array();
return (() => {
(() => {
let s_1355 = $$RT.seq(form_1352);
while (true) {
if ($$RT.truthy(s_1355)) {
(() => {
const entry_1356 = $$RT.first(s_1355);
return (() => {
out_1354.push(compile_expr_1022(env_1351, $$RT.nth(entry_1356, 0)));
return out_1354.push(compile_expr_1022(env_1351, $$RT.nth(entry_1356, 1)));
})();
})();
const recur_1357 = $$RT.next(s_1355);
s_1355 = recur_1357;
continue;
} else {
return null;
}
}
})();
return out_1354;
})();
})()), ")");
} else {
if ($$RT.truthy($$RT.isSet(form_1352))) {
return $$RT.str(rt_992(env_1351), ".hashSet(", join_with_1083(", ", compile_many_1021(env_1351, forms_of_999(form_1352))), ")");
} else {
if ($$RT.truthy(clj_lisp_util_1127.js_array_QMARK_(form_1352))) {
return $$RT.str("[", join_with_1083(", ", compile_many_1021(env_1351, form_1352)), "]");
} else {
if ($$RT.truthy(clj_lisp_util_1127.plain_object_QMARK_(form_1352))) {
{
const props_1358 = new Array();
(() => {
let s_1359 = $$RT.seq(form_1352);
while (true) {
if ($$RT.truthy(s_1359)) {
(() => {
const entry_1360 = $$RT.first(s_1359);
const obj_key_1361 = $$RT.nth(entry_1360, 0);
const compiled_1362 = compile_expr_1022(env_1351, $$RT.nth(entry_1360, 1));
return ($$RT.truthy(js_ident_QMARK__1004(obj_key_1361)) ? (props_1358.push($$RT.str(obj_key_1361, ": ", compiled_1362))) : (props_1358.push($$RT.str("[", JSON.stringify(obj_key_1361), "]: ", compiled_1362))));
})();
const recur_1363 = $$RT.next(s_1359);
s_1359 = recur_1363;
continue;
} else {
return null;
}
}
})();
return $$RT.str("({", join_with_1083(", ", props_1358), "})");
}
} else {
if ($$RT.truthy((() => {
const and__149_1364 = $$RT.isList(form_1352);
return ($$RT.truthy(and__149_1364) ? ($$RT.isEmpty(form_1352)) : (and__149_1364));
})())) {
throw new Error("Can't call nil");
} else {
if ($$RT.truthy(clj_lisp_util_1127.call_form_QMARK_(form_1352))) {
return compile_call_1024(env_1351, form_1352);
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
throw new Error($$RT.str("Cannot compile value: ", $$RT.prStr(form_1352)));
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
compile_expr_expanded_1023;
compile_call_1024 = (function compile_call_1365(env_1366, form_1367) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-call");
while (true) {
{
const items_1368 = forms_of_999(form_1367);
($$RT.truthy($$RT.eq($$RT.alength(items_1368), 0)) ? ((() => { throw new Error("Can't call nil"); })()) : (null));
{
const head_1369 = $$RT.aget(items_1368, 0);
($$RT.truthy((() => {
const and__150_1370 = $$RT.isSymbol(head_1369);
return ($$RT.truthy(and__150_1370) ? ((() => {
const and__151_1372 = (() => {
const or__152_1371 = $$RT.eq($$RT.namespace_(head_1369), "cljs.core");
return ($$RT.truthy(or__152_1371) ? (or__152_1371) : ($$RT.eq($$RT.namespace_(head_1369), "clojure.core")));
})();
return ($$RT.truthy(and__151_1372) ? ((() => {
const or__153_1373 = $$RT.eq($$RT.name_(head_1369), "unquote");
return ($$RT.truthy(or__153_1373) ? (or__153_1373) : ($$RT.eq($$RT.name_(head_1369), "unquote-splicing")));
})()) : (and__151_1372));
})()) : (and__150_1370));
})()) ? ((() => { throw new Error($$RT.str($$RT.name_(head_1369), " is not allowed outside syntax-quote")); })()) : (null));
{
const special_1374 = special_name_1000(head_1369);
if ($$RT.truthy(special_1374)) {
return compile_special_1025(env_1366, special_1374, items_1368);
} else {
if ($$RT.truthy((() => {
const and__154_1375 = $$RT.isSymbol(head_1369);
return ($$RT.truthy(and__154_1375) ? ((() => {
const and__155_1376 = $$RT.isNil($$RT.namespace_(head_1369));
return ($$RT.truthy(and__155_1376) ? (($$RT.name_(head_1369)).startsWith(".")) : (and__155_1376));
})()) : (and__154_1375));
})())) {
return compile_dot_method_1067(env_1366, ($$RT.name_(head_1369)).slice(1), items_1368.slice(1));
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
{
const arg_exprs_1377 = compile_many_1021(env_1366, items_1368.slice(1));
if ($$RT.truthy($$RT.isSymbol(head_1369))) {
{
const resolved_1378 = resolve_symbol_1013(env_1366, head_1369);
if ($$RT.truthy(resolved_1378.ctor)) {
return $$RT.str("new ", wrap_expr_1005(resolved_1378.expr), "(", join_with_1083(", ", arg_exprs_1377), ")");
} else {
return $$RT.str(wrap_expr_1005(resolved_1378.expr), "(", join_with_1083(", ", arg_exprs_1377), ")");
}
}
} else {
return $$RT.str(rt_992(env_1366), ".invoke(", compile_expr_1022(env_1366, head_1369), ", ", join_with_1083(", ", arg_exprs_1377), ")");
}
}
} else {
return null;
}
}
}
}
}
}
}
});
compile_call_1024;
compile_special_1025 = (function compile_special_1379(env_1380, spec_name_1381, items_1382) {
if (arguments.length !== 3) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-special");
while (true) {
if ($$RT.truthy($$RT.eq(spec_name_1381, "quote"))) {
return emit_quoted_1018(env_1380, $$RT.aget(items_1382, 1));
} else {
if ($$RT.truthy($$RT.eq(spec_name_1381, "if"))) {
return compile_if_expr_1026(env_1380, items_1382);
} else {
if ($$RT.truthy($$RT.eq(spec_name_1381, "do"))) {
return compile_do_expr_1027(env_1380, items_1382.slice(1));
} else {
if ($$RT.truthy($$RT.eq(spec_name_1381, "let*"))) {
return compile_bindings_1031(env_1380, items_1382);
} else {
if ($$RT.truthy($$RT.eq(spec_name_1381, "loop*"))) {
return compile_loop_1032(env_1380, items_1382);
} else {
if ($$RT.truthy($$RT.eq(spec_name_1381, "fn*"))) {
return compile_fn_1042(env_1380, items_1382);
} else {
if ($$RT.truthy((() => {
const or__156_1383 = $$RT.eq(spec_name_1381, "def");
return ($$RT.truthy(or__156_1383) ? (or__156_1383) : ((() => {
const or__157_1384 = $$RT.eq(spec_name_1381, "defmacro");
return ($$RT.truthy(or__157_1384) ? (or__157_1384) : ($$RT.eq(spec_name_1381, "ns")));
})()));
})())) {
throw new Error($$RT.str(spec_name_1381, " is only allowed at the top level"));
} else {
if ($$RT.truthy($$RT.eq(spec_name_1381, "recur"))) {
throw new Error("recur is not in tail position");
} else {
if ($$RT.truthy($$RT.eq(spec_name_1381, "throw"))) {
($$RT.truthy($$RT.lt($$RT.alength(items_1382), 2)) ? ((() => { throw new Error("throw requires an expression"); })()) : (null));
return $$RT.str("(() => { throw ", compile_expr_1022(env_1380, $$RT.aget(items_1382, 1)), "; })()");
} else {
if ($$RT.truthy($$RT.eq(spec_name_1381, "try"))) {
return compile_try_1072(env_1380, items_1382);
} else {
if ($$RT.truthy($$RT.eq(spec_name_1381, "new"))) {
return compile_new_1069(env_1380, items_1382);
} else {
if ($$RT.truthy($$RT.eq(spec_name_1381, "set!"))) {
return compile_set_1071(env_1380, items_1382);
} else {
if ($$RT.truthy($$RT.eq(spec_name_1381, "."))) {
return compile_dot_1068(env_1380, items_1382);
} else {
if ($$RT.truthy($$RT.eq(spec_name_1381, "var"))) {
($$RT.truthy($$RT.isSymbol($$RT.aget(items_1382, 1))) ? (null) : ((() => { throw new Error("var requires a symbol"); })()));
return (resolve_symbol_1013(env_1380, $$RT.aget(items_1382, 1))).expr;
} else {
if ($$RT.truthy((() => {
const or__158_1385 = $$RT.eq(spec_name_1381, "catch");
return ($$RT.truthy(or__158_1385) ? (or__158_1385) : ($$RT.eq(spec_name_1381, "finally")));
})())) {
throw new Error($$RT.str(spec_name_1381, " outside try"));
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
throw new Error($$RT.str("Special form is not implemented: ", spec_name_1381));
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
compile_special_1025;
compile_if_expr_1026 = (function compile_if_expr_1386(env_1387, items_1388) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-if-expr");
while (true) {
{
const test_1389 = compile_expr_1022(env_1387, $$RT.aget(items_1388, 1));
const then_expr_1390 = compile_expr_1022(env_1387, $$RT.aget(items_1388, 2));
const else_expr_1391 = compile_expr_1022(env_1387, $$RT.aget(items_1388, 3));
return $$RT.str("(", rt_992(env_1387), ".truthy(", test_1389, ") ? (", then_expr_1390, ") : (", else_expr_1391, "))");
}
}
});
compile_if_expr_1026;
compile_do_expr_1027 = (function compile_do_expr_1392(env_1393, body_1394) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-do-expr");
while (true) {
{
const n_1395 = $$RT.alength(body_1394);
if ($$RT.truthy($$RT.eq(n_1395, 0))) {
return "null";
} else {
if ($$RT.truthy($$RT.eq(n_1395, 1))) {
return compile_expr_1022(env_1393, $$RT.aget(body_1394, 0));
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
{
const lines_1396 = new Array();
return (() => {
let i_1397 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1397, $$RT.dec(n_1395)))) {
lines_1396.push($$RT.str(compile_expr_1022(env_1393, $$RT.aget(body_1394, i_1397)), ";"));
const recur_1398 = $$RT.inc(i_1397);
i_1397 = recur_1398;
continue;
} else {
lines_1396.push($$RT.str("return ", compile_expr_1022(env_1393, $$RT.aget(body_1394, i_1397)), ";"));
return $$RT.str("(() => {\n", join_with_1083("\n", lines_1396), "\n})()");
}
}
})();
}
} else {
return null;
}
}
}
}
}
});
compile_do_expr_1027;
compile_body_expr_1028 = (function compile_body_expr_1399(env_1400, body_1401) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-body-expr");
while (true) {
return compile_do_expr_1027(env_1400, body_1401);
}
});
compile_body_expr_1028;
with_locals_1029 = (function with_locals_1402(env_1403, f_1404) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "with-locals");
while (true) {
(env_1403.locals).push(new Map());
return (() => {
try {
return f_1404();
} finally {
(env_1403.locals).pop();
}
})();
}
});
with_locals_1029;
bind_pairs_1030 = (function bind_pairs_1406(env_1407, pairs_1408, decl_1409) {
if (arguments.length !== 3) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "bind-pairs");
while (true) {
($$RT.truthy($$RT.notEq($$RT.mod($$RT.alength(pairs_1408), 2), 0)) ? ((() => { throw new Error("Binding vector requires an even number of forms"); })()) : (null));
{
const lines_1410 = new Array();
const names_1411 = new Array();
(() => {
let i_1412 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1412, $$RT.alength(pairs_1408)))) {
(() => {
const sym_1413 = $$RT.aget(pairs_1408, i_1412);
return (() => {
($$RT.truthy((() => {
const and__159_1414 = $$RT.isSymbol(sym_1413);
return ($$RT.truthy(and__159_1414) ? ($$RT.isNil($$RT.namespace_(sym_1413))) : (and__159_1414));
})()) ? (null) : ((() => { throw new Error($$RT.str("Binding must be a simple symbol, got ", $$RT.prStr(sym_1413))); })()));
return (() => {
const init_1415 = compile_expr_1022(env_1407, $$RT.aget(pairs_1408, $$RT.inc(i_1412)));
const js_name_1416 = fresh_998(env_1407, $$RT.name_(sym_1413));
return (() => {
((env_1407.locals).at(-1)).set($$RT.name_(sym_1413), ({js: js_name_1416}));
lines_1410.push($$RT.str(decl_1409, " ", js_name_1416, " = ", init_1415, ";"));
return names_1411.push(js_name_1416);
})();
})();
})();
})();
const recur_1417 = $$RT.add(i_1412, 2);
i_1412 = recur_1417;
continue;
} else {
return null;
}
}
})();
return ({lines: lines_1410, names: names_1411});
}
}
});
bind_pairs_1030;
compile_bindings_1031 = (function compile_bindings_1418(env_1419, items_1420) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-bindings");
while (true) {
{
const pairs_1421 = forms_of_999($$RT.aget(items_1420, 1));
const body_1422 = items_1420.slice(2);
return with_locals_1029(env_1419, (function fn_1423() {
if (arguments.length !== 0) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn");
while (true) {
{
const bound_1424 = bind_pairs_1030(env_1419, pairs_1421, "const");
const value_1425 = compile_body_expr_1028(env_1419, body_1422);
return $$RT.str("(() => {\n", join_with_1083("\n", bound_1424.lines), "\nreturn ", value_1425, ";\n})()");
}
}
}));
}
}
});
compile_bindings_1031;
compile_loop_1032 = (function compile_loop_1426(env_1427, items_1428) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-loop");
while (true) {
{
const pairs_1429 = forms_of_999($$RT.aget(items_1428, 1));
const body_1430 = items_1428.slice(2);
return with_locals_1029(env_1427, (function fn_1431() {
if (arguments.length !== 0) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn");
while (true) {
{
const bound_1432 = bind_pairs_1030(env_1427, pairs_1429, "let");
(env_1427.loopStack).push(({params: bound_1432.names}));
return (() => {
try {
return (() => {
const tail_1434 = compile_tail_body_1034(env_1427, body_1430);
return $$RT.str("(() => {\n", join_with_1083("\n", bound_1432.lines), "\nwhile (true) {\n", tail_1434, "\n}\n})()");
})();
} finally {
(env_1427.loopStack).pop();
}
})();
}
}
}));
}
}
});
compile_loop_1032;
compile_tail_1033 = (function compile_tail_1435(env_1436, form_1437) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-tail");
while (true) {
{
const raw_1438 = clj_lisp_util_1127.realize(form_1437);
return with_loc_996(env_1436, raw_1438, (function fn_1439(own_1440) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn");
while (true) {
{
const expanded_1441 = expand_form_1009(env_1436, raw_1438);
const code_1442 = ($$RT.truthy(special_call_QMARK__1001(expanded_1441, "recur")) ? (compile_recur_1038(env_1436, forms_of_999(expanded_1441))) : (($$RT.truthy(special_call_QMARK__1001(expanded_1441, "if")) ? (compile_if_tail_1035(env_1436, forms_of_999(expanded_1441))) : (($$RT.truthy(special_call_QMARK__1001(expanded_1441, "do")) ? (compile_do_tail_1036(env_1436, (forms_of_999(expanded_1441)).slice(1))) : (($$RT.truthy(special_call_QMARK__1001(expanded_1441, "let*")) ? (compile_let_tail_1037(env_1436, forms_of_999(expanded_1441))) : (($$RT.truthy(special_call_QMARK__1001(expanded_1441, "throw")) ? ($$RT.str("throw ", compile_expr_1022(env_1436, $$RT.aget(forms_of_999(expanded_1441), 1)), ";")) : (($$RT.truthy($$RT.keyword("else")) ? ($$RT.str("return ", compile_expr_1022(env_1436, expanded_1441), ";")) : (null))))))))))));
return mark_source_997(env_1436, (() => {
const or__160_1443 = own_1440;
return ($$RT.truthy(or__160_1443) ? (or__160_1443) : (loc_of_993(expanded_1441)));
})(), code_1442);
}
}
}));
}
}
});
compile_tail_1033;
compile_tail_body_1034 = (function compile_tail_body_1444(env_1445, body_1446) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-tail-body");
while (true) {
{
const n_1447 = $$RT.alength(body_1446);
if ($$RT.truthy($$RT.eq(n_1447, 0))) {
return "return null;";
} else {
{
const lines_1448 = new Array();
return (() => {
let i_1449 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1449, $$RT.dec(n_1447)))) {
lines_1448.push($$RT.str(compile_expr_1022(env_1445, $$RT.aget(body_1446, i_1449)), ";"));
const recur_1450 = $$RT.inc(i_1449);
i_1449 = recur_1450;
continue;
} else {
lines_1448.push(compile_tail_1033(env_1445, $$RT.aget(body_1446, i_1449)));
return join_with_1083("\n", lines_1448);
}
}
})();
}
}
}
}
});
compile_tail_body_1034;
compile_if_tail_1035 = (function compile_if_tail_1451(env_1452, items_1453) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-if-tail");
while (true) {
{
const test_1454 = compile_expr_1022(env_1452, $$RT.aget(items_1453, 1));
const then_tail_1455 = compile_tail_1033(env_1452, $$RT.aget(items_1453, 2));
const else_tail_1456 = compile_tail_1033(env_1452, $$RT.aget(items_1453, 3));
return $$RT.str("if (", rt_992(env_1452), ".truthy(", test_1454, ")) {\n", then_tail_1455, "\n} else {\n", else_tail_1456, "\n}");
}
}
});
compile_if_tail_1035;
compile_do_tail_1036 = (function compile_do_tail_1457(env_1458, body_1459) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-do-tail");
while (true) {
return compile_tail_body_1034(env_1458, body_1459);
}
});
compile_do_tail_1036;
compile_let_tail_1037 = (function compile_let_tail_1460(env_1461, items_1462) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-let-tail");
while (true) {
{
const pairs_1463 = forms_of_999($$RT.aget(items_1462, 1));
const body_1464 = items_1462.slice(2);
return with_locals_1029(env_1461, (function fn_1465() {
if (arguments.length !== 0) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn");
while (true) {
{
const bound_1466 = bind_pairs_1030(env_1461, pairs_1463, "const");
const tail_1467 = compile_tail_body_1034(env_1461, body_1464);
return $$RT.str("{\n", join_with_1083("\n", bound_1466.lines), "\n", tail_1467, "\n}");
}
}
}));
}
}
});
compile_let_tail_1037;
compile_recur_1038 = (function compile_recur_1468(env_1469, items_1470) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-recur");
while (true) {
{
const frame_1471 = (env_1469.loopStack).at(-1);
($$RT.truthy(frame_1471) ? (null) : ((() => { throw new Error("recur is not in tail position"); })()));
{
const args_1472 = items_1470.slice(1);
($$RT.truthy($$RT.notEq($$RT.alength(args_1472), $$RT.alength(frame_1471.params))) ? ((() => { throw new Error($$RT.str("Wrong number of args (", $$RT.alength(args_1472), ") passed to recur, expected ", $$RT.alength(frame_1471.params))); })()) : (null));
{
const temps_1473 = new Array();
const lines_1474 = new Array();
(() => {
let i_1475 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1475, $$RT.alength(args_1472)))) {
(env_1469.uid = $$RT.inc(env_1469.uid));
(() => {
const temp_1476 = $$RT.str("recur_", env_1469.uid);
const expr_1477 = compile_expr_1022(env_1469, $$RT.aget(args_1472, i_1475));
return (() => {
temps_1473.push(({temp: temp_1476, expr: expr_1477}));
return lines_1474.push($$RT.str("const ", temp_1476, " = ", expr_1477, ";"));
})();
})();
const recur_1478 = $$RT.inc(i_1475);
i_1475 = recur_1478;
continue;
} else {
return null;
}
}
})();
(() => {
let i_1479 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1479, $$RT.alength(frame_1471.params)))) {
lines_1474.push($$RT.str($$RT.aget(frame_1471.params, i_1479), " = ", ($$RT.aget(temps_1473, i_1479)).temp, ";"));
const recur_1480 = $$RT.inc(i_1479);
i_1479 = recur_1480;
continue;
} else {
return null;
}
}
})();
lines_1474.push("continue;");
return join_with_1083("\n", lines_1474);
}
}
}
}
});
compile_recur_1038;
parse_params_1039 = (function parse_params_1481(vec_form_1482) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "parse-params");
while (true) {
{
const items_1483 = forms_of_999(vec_form_1482);
const fixed_1484 = new Array();
const rest_sym_1485 = $$RT.atom(null);
(() => {
let i_1486 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1486, $$RT.alength(items_1483)))) {
{
const param_1487 = $$RT.aget(items_1483, i_1486);
($$RT.truthy((() => {
const and__161_1488 = $$RT.isSymbol(param_1487);
return ($$RT.truthy(and__161_1488) ? ($$RT.isNil($$RT.namespace_(param_1487))) : (and__161_1488));
})()) ? (null) : ((() => { throw new Error("Parameter must be a simple symbol"); })()));
if ($$RT.truthy($$RT.eq($$RT.name_(param_1487), "&"))) {
{
const rest_param_1489 = $$RT.aget(items_1483, $$RT.inc(i_1486));
($$RT.truthy((() => {
const and__162_1490 = $$RT.isSymbol(rest_param_1489);
return ($$RT.truthy(and__162_1490) ? ($$RT.isNil($$RT.namespace_(rest_param_1489))) : (and__162_1490));
})()) ? (null) : ((() => { throw new Error("Rest parameter must be a simple symbol"); })()));
($$RT.truthy($$RT.lt($$RT.add(i_1486, 2), $$RT.alength(items_1483))) ? ((() => { throw new Error("Rest parameter must be last"); })()) : (null));
return $$RT.reset(rest_sym_1485, rest_param_1489);
}
} else {
fixed_1484.push(param_1487);
const recur_1491 = $$RT.inc(i_1486);
i_1486 = recur_1491;
continue;
}
}
} else {
return null;
}
}
})();
return ({fixed: fixed_1484, rest: $$RT.deref(rest_sym_1485)});
}
}
});
parse_params_1039;
parse_fn_1040 = (function parse_fn_1492(items_1493) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "parse-fn");
while (true) {
{
const named_1494 = $$RT.isSymbol($$RT.aget(items_1493, 1));
const start_1495 = ($$RT.truthy(named_1494) ? (2) : (1));
const fn_name_1496 = ($$RT.truthy(named_1494) ? ($$RT.aget(items_1493, 1)) : (null));
const arities_1497 = new Array();
($$RT.truthy($$RT.isVector($$RT.aget(items_1493, start_1495))) ? (arities_1497.push(({params: $$RT.aget(items_1493, start_1495), body: items_1493.slice($$RT.inc(start_1495))}))) : ((() => {
let i_1498 = start_1495;
while (true) {
if ($$RT.truthy($$RT.lt(i_1498, $$RT.alength(items_1493)))) {
(() => {
const clause_1499 = forms_of_999($$RT.aget(items_1493, i_1498));
return (() => {
($$RT.truthy($$RT.isVector($$RT.aget(clause_1499, 0))) ? (null) : ((() => { throw new Error("fn* arity must start with a vector"); })()));
return arities_1497.push(({params: $$RT.aget(clause_1499, 0), body: clause_1499.slice(1)}));
})();
})();
const recur_1500 = $$RT.inc(i_1498);
i_1498 = recur_1500;
continue;
} else {
return null;
}
}
})()));
($$RT.truthy($$RT.eq($$RT.alength(arities_1497), 0)) ? ((() => { throw new Error("fn* requires an arity"); })()) : (null));
return ({name: fn_name_1496, arities: arities_1497});
}
}
});
parse_fn_1040;
arity_label_1041 = (function arity_label_1501(fn_name_1502) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "arity-label");
while (true) {
return JSON.stringify(($$RT.truthy(fn_name_1502) ? ($$RT.name_(fn_name_1502)) : ("fn")));
}
});
arity_label_1041;
compile_fixed_header_1043 = (function compile_fixed_header_1503(env_1504, parsed_1505, label_1506, exact_1507) {
if (arguments.length !== 4) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-fixed-header");
while (true) {
{
const names_1508 = new Array();
const lines_1509 = new Array();
const fixed_1510 = parsed_1505.fixed;
($$RT.truthy(exact_1507) ? (lines_1509.push($$RT.str("if (arguments.length !== ", $$RT.alength(fixed_1510), ") throw new Error(\"Wrong number of args (\" + arguments.length + \") passed to \" + ", label_1506, ");"))) : (lines_1509.push($$RT.str("if (arguments.length < ", $$RT.alength(fixed_1510), ") throw new Error(\"Wrong number of args (\" + arguments.length + \") passed to \" + ", label_1506, ");"))));
(() => {
let index_1511 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(index_1511, $$RT.alength(fixed_1510)))) {
(() => {
const param_1512 = $$RT.aget(fixed_1510, index_1511);
const js_name_1513 = fresh_998(env_1504, $$RT.name_(param_1512));
return (() => {
((env_1504.locals).at(-1)).set($$RT.name_(param_1512), ({js: js_name_1513}));
names_1508.push(js_name_1513);
return lines_1509.push($$RT.str("let ", js_name_1513, " = arguments[", index_1511, "];"));
})();
})();
const recur_1514 = $$RT.inc(index_1511);
index_1511 = recur_1514;
continue;
} else {
return null;
}
}
})();
($$RT.truthy(parsed_1505.rest) ? ((() => {
const js_name_1515 = fresh_998(env_1504, $$RT.name_(parsed_1505.rest));
return (() => {
((env_1504.locals).at(-1)).set($$RT.name_(parsed_1505.rest), ({js: js_name_1515}));
names_1508.push(js_name_1515);
return lines_1509.push($$RT.str("let ", js_name_1515, " = ", rt_992(env_1504), ".seq(Array.prototype.slice.call(arguments, ", $$RT.alength(fixed_1510), "));"));
})();
})()) : (null));
return ({names: names_1508, lines: lines_1509});
}
}
});
compile_fixed_header_1043;
compile_arity_function_1044 = (function compile_arity_function_1516(env_1517, fname_1518, arity_1519, fn_name_1520) {
if (arguments.length !== 4) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-arity-function");
while (true) {
{
const parsed_1521 = parse_params_1039(arity_1519.params);
const label_1522 = arity_label_1041(fn_name_1520);
return with_locals_1029(env_1517, (function fn_1523() {
if (arguments.length !== 0) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn");
while (true) {
if ($$RT.truthy(parsed_1521.rest)) {
{
const header_1524 = compile_fixed_header_1043(env_1517, parsed_1521, label_1522, false);
(env_1517.loopStack).push(({params: header_1524.names}));
return (() => {
try {
return (() => {
const body_1526 = compile_tail_body_1034(env_1517, arity_1519.body);
return $$RT.str("(function ", fname_1518, "() {\n", join_with_1083("\n", header_1524.lines), "\nwhile (true) {\n", body_1526, "\n}\n})");
})();
} finally {
(env_1517.loopStack).pop();
}
})();
}
} else {
{
const params_1527 = new Array();
const fixed_1528 = parsed_1521.fixed;
(() => {
let i_1529 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1529, $$RT.alength(fixed_1528)))) {
(() => {
const param_1530 = $$RT.aget(fixed_1528, i_1529);
const js_name_1531 = fresh_998(env_1517, $$RT.name_(param_1530));
return (() => {
((env_1517.locals).at(-1)).set($$RT.name_(param_1530), ({js: js_name_1531}));
return params_1527.push(js_name_1531);
})();
})();
const recur_1532 = $$RT.inc(i_1529);
i_1529 = recur_1532;
continue;
} else {
return null;
}
}
})();
(env_1517.loopStack).push(({params: params_1527}));
return (() => {
try {
return (() => {
const body_1534 = compile_tail_body_1034(env_1517, arity_1519.body);
return $$RT.str("(function ", fname_1518, "(", join_with_1083(", ", params_1527), ") {\nif (arguments.length !== ", $$RT.alength(fixed_1528), ") throw new Error(\"Wrong number of args (\" + arguments.length + \") passed to \" + ", label_1522, ");\nwhile (true) {\n", body_1534, "\n}\n})");
})();
} finally {
(env_1517.loopStack).pop();
}
})();
}
}
}
}));
}
}
});
compile_arity_function_1044;
compile_arity_branch_1045 = (function compile_arity_branch_1535(env_1536, arity_1537, fn_name_1538, variadic_1539) {
if (arguments.length !== 4) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-arity-branch");
while (true) {
{
const parsed_1540 = parse_params_1039(arity_1537.params);
const test_1541 = ($$RT.truthy(variadic_1539) ? ($$RT.str("arguments.length >= ", $$RT.alength(parsed_1540.fixed))) : ($$RT.str("arguments.length === ", $$RT.alength(parsed_1540.fixed))));
return with_locals_1029(env_1536, (function fn_1542() {
if (arguments.length !== 0) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn");
while (true) {
{
const header_1543 = compile_fixed_header_1043(env_1536, parsed_1540, arity_label_1041(fn_name_1538), $$RT.not(variadic_1539));
(env_1536.loopStack).push(({params: header_1543.names}));
return (() => {
try {
return (() => {
const body_1545 = compile_tail_body_1034(env_1536, arity_1537.body);
return $$RT.str("if (", test_1541, ") {\n", join_with_1083("\n", header_1543.lines), "\nwhile (true) {\n", body_1545, "\n}\n}");
})();
} finally {
(env_1536.loopStack).pop();
}
})();
}
}
}));
}
}
});
compile_arity_branch_1045;
compile_multi_arity_1046 = (function compile_multi_arity_1546(env_1547, fname_1548, arities_1549, fn_name_1550) {
if (arguments.length !== 4) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-multi-arity");
while (true) {
{
const exact_1551 = new Array();
const variadic_1552 = new Array();
(() => {
let i_1553 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1553, $$RT.alength(arities_1549)))) {
(() => {
const arity_1554 = $$RT.aget(arities_1549, i_1553);
const parsed_1555 = parse_params_1039(arity_1554.params);
return ($$RT.truthy(parsed_1555.rest) ? (variadic_1552.push(arity_1554)) : (exact_1551.push(arity_1554)));
})();
const recur_1556 = $$RT.inc(i_1553);
i_1553 = recur_1556;
continue;
} else {
return null;
}
}
})();
($$RT.truthy($$RT.gt($$RT.alength(variadic_1552), 1)) ? ((() => { throw new Error("Only one variadic arity is allowed"); })()) : (null));
(() => {
const seen_1557 = new Set();
return (() => {
let i_1558 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1558, $$RT.alength(exact_1551)))) {
(() => {
const n_1559 = $$RT.alength((parse_params_1039(($$RT.aget(exact_1551, i_1558)).params)).fixed);
return (() => {
($$RT.truthy(seen_1557.has(n_1559)) ? ((() => { throw new Error($$RT.str("Duplicate arity: ", n_1559)); })()) : (null));
return seen_1557.add(n_1559);
})();
})();
const recur_1560 = $$RT.inc(i_1558);
i_1558 = recur_1560;
continue;
} else {
return null;
}
}
})();
})();
{
const branches_1561 = new Array();
(() => {
let i_1562 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1562, $$RT.alength(exact_1551)))) {
branches_1561.push(compile_arity_branch_1045(env_1547, $$RT.aget(exact_1551, i_1562), fn_name_1550, false));
const recur_1563 = $$RT.inc(i_1562);
i_1562 = recur_1563;
continue;
} else {
return null;
}
}
})();
($$RT.truthy($$RT.isPos($$RT.alength(variadic_1552))) ? (branches_1561.push(compile_arity_branch_1045(env_1547, $$RT.aget(variadic_1552, 0), fn_name_1550, true))) : (null));
return $$RT.str("(function ", fname_1548, "() {\n", join_with_1083("\n", branches_1561), "\nthrow new Error(\"Wrong number of args (\" + arguments.length + \") passed to \" + ", arity_label_1041(fn_name_1550), ");\n})");
}
}
}
});
compile_multi_arity_1046;
compile_fn_1042 = (function compile_fn_1564(env_1565, items_1566) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-fn");
while (true) {
{
const parsed_1567 = parse_fn_1040(items_1566);
const fname_1568 = fresh_998(env_1565, ($$RT.truthy(parsed_1567.name) ? ($$RT.name_(parsed_1567.name)) : ("fn")));
return with_locals_1029(env_1565, (function fn_1569() {
if (arguments.length !== 0) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn");
while (true) {
($$RT.truthy(parsed_1567.name) ? (((env_1565.locals).at(-1)).set($$RT.name_(parsed_1567.name), ({js: fname_1568}))) : (null));
{
const arities_1570 = parsed_1567.arities;
if ($$RT.truthy($$RT.eq($$RT.alength(arities_1570), 1))) {
return compile_arity_function_1044(env_1565, fname_1568, $$RT.aget(arities_1570, 0), parsed_1567.name);
} else {
return compile_multi_arity_1046(env_1565, fname_1568, arities_1570, parsed_1567.name);
}
}
}
}));
}
}
});
compile_fn_1042;
private_sym_QMARK__1047 = (function private_sym_QMARK__1571(sym_1572) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "private-sym?");
while (true) {
{
const value_1573 = $$RT.meta(sym_1572);
{
const and__163_1574 = $$RT.isMap(value_1573);
if ($$RT.truthy(and__163_1574)) {
return $$RT.eq($$RT.get(value_1573, $$RT.keyword("private")), true);
} else {
return and__163_1574;
}
}
}
}
});
private_sym_QMARK__1047;
emit_var_1048 = (function emit_var_1575(env_1576, var_name_1577, init_1578, priv_1579) {
if (arguments.length !== 4) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "emit-var");
while (true) {
{
const key_1580 = $$RT.str(env_1576.ns, "/", var_name_1577);
const existing_1581 = (env_1576.defs).get(key_1580);
const js_name_1586 = ($$RT.truthy((() => {
const and__164_1582 = existing_1581;
return ($$RT.truthy(and__164_1582) ? ((() => {
const and__165_1583 = existing_1581.js;
return ($$RT.truthy(and__165_1583) ? ((() => {
const and__166_1584 = $$RT.eq(existing_1581.unit, env_1576.unit);
return ($$RT.truthy(and__166_1584) ? ($$RT.not(existing_1581.macro)) : (and__166_1584));
})()) : (and__165_1583));
})()) : (and__164_1582));
})()) ? ((() => {
(env_1576.statements).push($$RT.str(existing_1581.js, " = ", init_1578, ";"));
return existing_1581.js;
})()) : ((() => {
const created_1585 = fresh_998(env_1576, var_name_1577);
return (() => {
(env_1576.statements).push($$RT.str("var ", created_1585, " = ", init_1578, ";"));
return created_1585;
})();
})()));
($$RT.truthy($$RT.notEq(env_1576.mode, "module")) ? ((env_1576.statements).push($$RT.str("vars[", JSON.stringify(key_1580), "] = ", js_name_1586, ";"))) : (null));
(env_1576.defs).set(key_1580, ({js: js_name_1586, macro: false, private: ($$RT.truthy(priv_1579) ? (true) : (false)), ns: env_1576.ns, name: var_name_1577, unit: env_1576.unit, exportName: munge_name_986(var_name_1577)}));
(env_1576.definedHere).push(key_1580);
return js_name_1586;
}
}
});
emit_var_1048;
compile_def_1049 = (function compile_def_1587(env_1588, items_1589) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-def");
while (true) {
{
const name_sym_1590 = $$RT.aget(items_1589, 1);
($$RT.truthy((() => {
const and__167_1591 = $$RT.isSymbol(name_sym_1590);
return ($$RT.truthy(and__167_1591) ? ($$RT.isNil($$RT.namespace_(name_sym_1590))) : (and__167_1591));
})()) ? (null) : ((() => { throw new Error("def name must be a simple symbol"); })()));
{
const n_1592 = $$RT.alength(items_1589);
if ($$RT.truthy($$RT.lte(n_1592, 2))) {
return emit_var_1048(env_1588, $$RT.name_(name_sym_1590), "null", private_sym_QMARK__1047(name_sym_1590));
} else {
if ($$RT.truthy($$RT.eq(n_1592, 3))) {
return emit_var_1048(env_1588, $$RT.name_(name_sym_1590), compile_expr_1022(env_1588, $$RT.aget(items_1589, 2)), private_sym_QMARK__1047(name_sym_1590));
} else {
if ($$RT.truthy((() => {
const and__168_1593 = $$RT.eq(n_1592, 4);
return ($$RT.truthy(and__168_1593) ? ($$RT.isString($$RT.aget(items_1589, 2))) : (and__168_1593));
})())) {
return emit_var_1048(env_1588, $$RT.name_(name_sym_1590), compile_expr_1022(env_1588, $$RT.aget(items_1589, 3)), private_sym_QMARK__1047(name_sym_1590));
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
throw new Error("Too many arguments to def");
} else {
return null;
}
}
}
}
}
}
}
});
compile_def_1049;
compile_defmacro_1050 = (function compile_defmacro_1594(env_1595, items_1596) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-defmacro");
while (true) {
{
const raw_1597 = $$RT.aget(items_1596, 1);
($$RT.truthy((() => {
const and__169_1598 = $$RT.isSymbol(raw_1597);
return ($$RT.truthy(and__169_1598) ? ($$RT.isNil($$RT.namespace_(raw_1597))) : (and__169_1598));
})()) ? (null) : ((() => { throw new Error("defmacro name must be a simple symbol"); })()));
{
const i_1599 = ($$RT.truthy($$RT.isString($$RT.aget(items_1596, 2))) ? (($$RT.truthy($$RT.isMap($$RT.aget(items_1596, 3))) ? (4) : (3))) : (($$RT.truthy($$RT.isMap($$RT.aget(items_1596, 2))) ? (3) : (2))));
const tail_1600 = items_1596.slice(i_1599);
const args_1601 = new Array();
args_1601.push($$RT.symbol("fn"));
args_1601.push($$RT.symbol($$RT.name_(raw_1597)));
(() => {
let j_1602 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(j_1602, $$RT.alength(tail_1600)))) {
args_1601.push($$RT.aget(tail_1600, j_1602));
const recur_1603 = $$RT.inc(j_1602);
j_1602 = recur_1603;
continue;
} else {
return null;
}
}
})();
{
const fn_form_1604 = $$RT.apply($$RT.list, $$RT.seq(args_1601));
const previous_1605 = env_1595.rtOverride;
(env_1595.rtOverride = "rt");
{
const macro_fn_1610 = (() => {
try {
return (() => {
const js_code_1607 = compile_expr_1022(env_1595, fn_form_1604);
return (() => {
try {
return $$RT.invoke(new Function("rt", "vars", $$RT.str("return (", js_code_1607, ");")), $$RT.runtimeNamespace(), env_1595.vars);
} catch (e_1608) {
if (e_1608 instanceof Error) {
const error_1609 = e_1608;
return (() => { throw new Error($$RT.str("Failed to compile macro ", $$RT.name_(raw_1597), ": ", error_1609.message, "\n", js_code_1607)); })();
}
throw e_1608;
}
})();
})();
} finally {
(env_1595.rtOverride = previous_1605);
}
})();
const key_1611 = $$RT.str(env_1595.ns, "/", $$RT.name_(raw_1597));
(env_1595.macros).set(key_1611, (function fn_1612(form_1613) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn");
while (true) {
return macro_fn_1610.apply(null, (forms_of_999(form_1613)).slice(1));
}
}));
(env_1595.defs).set(key_1611, ({js: null, macro: true, private: true, ns: env_1595.ns, name: $$RT.name_(raw_1597), unit: env_1595.unit, exportName: munge_name_986($$RT.name_(raw_1597))}));
return "null";
}
}
}
}
}
});
compile_defmacro_1050;
sym_ns_name_1051 = (function sym_ns_name_1614(sym_1615) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "sym-ns-name");
while (true) {
if ($$RT.truthy($$RT.isSymbol(sym_1615))) {
if ($$RT.truthy($$RT.namespace_(sym_1615))) {
return $$RT.str($$RT.namespace_(sym_1615), ".", $$RT.name_(sym_1615));
} else {
return $$RT.name_(sym_1615);
}
} else {
throw new Error($$RT.str("Namespace name must be a symbol, got ", $$RT.prStr(sym_1615)));
}
}
});
sym_ns_name_1051;
unquote_spec_1052 = (function unquote_spec_1616(spec_1617) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "unquote-spec");
while (true) {
if ($$RT.truthy(clj_lisp_util_1127.call_form_QMARK_(spec_1617))) {
{
const items_1618 = forms_of_999(spec_1617);
const head_1619 = $$RT.aget(items_1618, 0);
if ($$RT.truthy((() => {
const and__170_1620 = $$RT.isSymbol(head_1619);
return ($$RT.truthy(and__170_1620) ? ((() => {
const and__171_1621 = $$RT.isNil($$RT.namespace_(head_1619));
return ($$RT.truthy(and__171_1621) ? ($$RT.eq($$RT.name_(head_1619), "quote")) : (and__171_1621));
})()) : (and__170_1620));
})())) {
return $$RT.aget(items_1618, 1);
} else {
return spec_1617;
}
}
} else {
return spec_1617;
}
}
});
unquote_spec_1052;
array_has_QMARK__1053 = (function array_has_QMARK__1622(arr_1623, item_1624) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "array-has?");
while (true) {
return (() => {
let i_1625 = 0;
while (true) {
if ($$RT.truthy($$RT.gte(i_1625, $$RT.alength(arr_1623)))) {
return false;
} else {
if ($$RT.truthy($$RT.eq($$RT.aget(arr_1623, i_1625), item_1624))) {
return true;
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
const recur_1626 = $$RT.inc(i_1625);
i_1625 = recur_1626;
continue;
} else {
return null;
}
}
}
}
})();
}
});
array_has_QMARK__1053;
unique_resolved_1054 = (function unique_resolved_1627(paths_1628) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "unique-resolved");
while (true) {
{
const seen_1629 = new Set();
const out_1630 = new Array();
(() => {
let i_1631 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1631, $$RT.alength(paths_1628)))) {
(() => {
const item_1632 = node_path_973.resolve($$RT.aget(paths_1628, i_1631));
return ($$RT.truthy(seen_1629.has(item_1632)) ? (null) : ((() => {
seen_1629.add(item_1632);
return out_1630.push(item_1632);
})()));
})();
const recur_1633 = $$RT.inc(i_1631);
i_1631 = recur_1633;
continue;
} else {
return null;
}
}
})();
return out_1630;
}
}
});
unique_resolved_1054;
ns_candidates_1056 = (function ns_candidates_1634(ns_name_1635) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "ns-candidates");
while (true) {
{
const parts_1636 = ns_name_1635.split(".");
const dotted_1637 = parts_1636.join("/");
const underscored_parts_1638 = new Array();
(() => {
let i_1639 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1639, $$RT.alength(parts_1636)))) {
underscored_parts_1638.push(($$RT.aget(parts_1636, i_1639)).replaceAll("-", "_"));
const recur_1640 = $$RT.inc(i_1639);
i_1639 = recur_1640;
continue;
} else {
return null;
}
}
})();
{
const underscored_1641 = underscored_parts_1638.join("/");
const names_1642 = new Array();
($$RT.truthy($$RT.eq(underscored_1641, dotted_1637)) ? (names_1642.push(dotted_1637)) : ((() => {
names_1642.push(dotted_1637);
return names_1642.push(underscored_1641);
})()));
{
const out_1643 = new Array();
(() => {
let i_1644 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1644, $$RT.alength(names_1642)))) {
out_1643.push($$RT.str($$RT.aget(names_1642, i_1644), ".cljs"));
out_1643.push($$RT.str($$RT.aget(names_1642, i_1644), ".cljc"));
const recur_1645 = $$RT.inc(i_1644);
i_1644 = recur_1645;
continue;
} else {
return null;
}
}
})();
return out_1643;
}
}
}
}
});
ns_candidates_1056;
infer_roots_1055 = (function infer_roots_1646(file_1647, ns_name_1648) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "infer-roots");
while (true) {
if ($$RT.truthy((() => {
const or__172_1649 = $$RT.not(file_1647);
return ($$RT.truthy(or__172_1649) ? (or__172_1649) : ($$RT.not(ns_name_1648)));
})())) {
return new Array();
} else {
{
const abs_1650 = node_path_973.resolve(file_1647);
const relatives_1651 = ns_candidates_1056(ns_name_1648);
const roots_1652 = new Array();
(() => {
let i_1653 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1653, $$RT.alength(relatives_1651)))) {
(() => {
const rel_1654 = (($$RT.aget(relatives_1651, i_1653)).split("/")).join(node_path_973.sep);
return ($$RT.truthy(abs_1650.endsWith(rel_1654)) ? (roots_1652.push(abs_1650.slice(0, $$RT.sub($$RT.alength(abs_1650), $$RT.alength(rel_1654))))) : (null));
})();
const recur_1655 = $$RT.inc(i_1653);
i_1653 = recur_1655;
continue;
} else {
return null;
}
}
})();
return roots_1652;
}
}
}
});
infer_roots_1055;
find_ns_file_1057 = (function find_ns_file_1656(env_1657, ns_name_1658) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "find-ns-file");
while (true) {
{
const roots_1659 = env_1657.sourcePaths;
const rels_1660 = ns_candidates_1056(ns_name_1658);
return (() => {
let ri_1661 = 0;
while (true) {
if ($$RT.truthy($$RT.gte(ri_1661, $$RT.alength(roots_1659)))) {
return null;
} else {
{
const found_1666 = (() => {
let ci_1662 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(ci_1662, $$RT.alength(rels_1660)))) {
{
const full_1663 = node_path_973.join($$RT.aget(roots_1659, ri_1661), $$RT.aget(rels_1660, ci_1662));
if ($$RT.truthy((() => {
const and__173_1664 = node_fs_974.existsSync(full_1663);
return ($$RT.truthy(and__173_1664) ? ((node_fs_974.statSync(full_1663)).isFile()) : (and__173_1664));
})())) {
return full_1663;
} else {
const recur_1665 = $$RT.inc(ci_1662);
ci_1662 = recur_1665;
continue;
}
}
} else {
return null;
}
}
})();
if ($$RT.truthy(found_1666)) {
return found_1666;
} else {
const recur_1667 = $$RT.inc(ri_1661);
ri_1661 = recur_1667;
continue;
}
}
}
}
})();
}
}
});
find_ns_file_1057;
ns_out_file_1058 = (function ns_out_file_1668(out_dir_1669, ns_name_1670) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "ns-out-file");
while (true) {
{
const parts_1671 = ns_name_1670.split(".");
const mapped_1672 = new Array();
(() => {
let i_1673 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1673, $$RT.alength(parts_1671)))) {
mapped_1672.push(($$RT.aget(parts_1671, i_1673)).replaceAll("-", "_"));
const recur_1674 = $$RT.inc(i_1673);
i_1673 = recur_1674;
continue;
} else {
return null;
}
}
})();
return node_path_973.join(out_dir_1669, $$RT.str(join_with_1083(node_path_973.sep, mapped_1672), ".js"));
}
}
});
ns_out_file_1058;
compile_dependency_1059 = (function compile_dependency_1675(env_1676, ns_name_1677) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-dependency");
while (true) {
if ($$RT.truthy((() => {
const or__174_1678 = clj_lisp_registry_1113.builtin_runtime_ns(ns_name_1677);
return ($$RT.truthy(or__174_1678) ? (or__174_1678) : ((env_1676.compiledNs).has(ns_name_1677)));
})())) {
return null;
} else {
($$RT.truthy((env_1676.compiling).has(ns_name_1677)) ? ((() => { throw new Error($$RT.str("Circular namespace dependency: ", ns_name_1677)); })()) : (null));
{
const file_1679 = find_ns_file_1057(env_1676, ns_name_1677);
($$RT.truthy(file_1679) ? (null) : ((() => { throw new Error($$RT.str("Cannot find namespace ", ns_name_1677)); })()));
{
const saved_1680 = ({ns: env_1676.ns, moduleNs: env_1676.moduleNs, aliases: env_1676.aliases, refers: env_1676.refers, statements: env_1676.statements, imports: env_1676.imports, definedHere: env_1676.definedHere, unit: env_1676.unit, file: env_1676.file, sourcePaths: env_1676.sourcePaths, mode: env_1676.mode, locs: env_1676.locs, source: env_1676.source, loc: env_1676.loc, locForm: env_1676.locForm});
(env_1676.compiling).add(ns_name_1677);
(env_1676.locs = new Array());
return (() => {
try {
return (() => {
(env_1676.aliases = new Map());
(env_1676.refers = default_refers_988());
(env_1676.ns = ns_name_1677);
(env_1676.moduleNs = ns_name_1677);
(env_1676.nextUnit = $$RT.inc(env_1676.nextUnit));
(env_1676.unit = env_1676.nextUnit);
(env_1676.file = file_1679);
(env_1676.definedHere = new Array());
(env_1676.imports = new Array());
(() => {
const child_1682 = new Array();
const roots_1683 = infer_roots_1055(file_1679, ns_name_1677);
return (() => {
(() => {
let i_1684 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1684, $$RT.alength(roots_1683)))) {
child_1682.push($$RT.aget(roots_1683, i_1684));
const recur_1685 = $$RT.inc(i_1684);
i_1684 = recur_1685;
continue;
} else {
return null;
}
}
})();
child_1682.push(node_path_973.dirname(file_1679));
(() => {
let i_1686 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1686, $$RT.alength(saved_1680.sourcePaths)))) {
child_1682.push($$RT.aget(saved_1680.sourcePaths, i_1686));
const recur_1687 = $$RT.inc(i_1686);
i_1686 = recur_1687;
continue;
} else {
return null;
}
}
})();
return (env_1676.sourcePaths = unique_resolved_1054(child_1682));
})();
})();
(() => {
const source_1688 = node_fs_974.readFileSync(file_1679, "utf8");
return ($$RT.truthy($$RT.eq(env_1676.mode, "module")) ? ((() => {
($$RT.truthy(env_1676.outDir) ? (null) : ((() => { throw new Error($$RT.str("outDir is required to compile namespace ", ns_name_1677)); })()));
(env_1676.statements = new Array());
(() => {
const last_1689 = compile_program_1075(env_1676, source_1688);
return ($$RT.truthy($$RT.notEq(last_1689, "null")) ? ((env_1676.statements).push($$RT.str(last_1689, ";"))) : (null));
})();
return (() => {
const out_file_1690 = ns_out_file_1058(env_1676.outDir, ns_name_1677);
return (() => {
node_fs_974.mkdirSync(node_path_973.dirname(out_file_1690), ({recursive: true}));
write_module_1082(env_1676, out_file_1690);
return (env_1676.nsFiles).set(ns_name_1677, out_file_1690);
})();
})();
})()) : ((() => {
const bucket_1691 = new Array();
return (() => {
(env_1676.statements = bucket_1691);
(() => {
const last_1692 = compile_program_1075(env_1676, source_1688);
return ($$RT.truthy($$RT.notEq(last_1692, "null")) ? (bucket_1691.push($$RT.str(last_1692, ";"))) : (null));
})();
return (() => {
let i_1693 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1693, $$RT.alength(bucket_1691)))) {
(saved_1680.statements).push($$RT.aget(bucket_1691, i_1693));
const recur_1694 = $$RT.inc(i_1693);
i_1693 = recur_1694;
continue;
} else {
return null;
}
}
})();
})();
})()));
})();
return (env_1676.compiledNs).add(ns_name_1677);
})();
} finally {
(env_1676.compiling).delete(ns_name_1677);
(env_1676.ns = saved_1680.ns);
(env_1676.moduleNs = saved_1680.moduleNs);
(env_1676.aliases = saved_1680.aliases);
(env_1676.refers = saved_1680.refers);
(env_1676.statements = saved_1680.statements);
(env_1676.imports = saved_1680.imports);
(env_1676.definedHere = saved_1680.definedHere);
(env_1676.unit = saved_1680.unit);
(env_1676.file = saved_1680.file);
(env_1676.sourcePaths = saved_1680.sourcePaths);
(env_1676.mode = saved_1680.mode);
(env_1676.locs = saved_1680.locs);
(env_1676.source = saved_1680.source);
(env_1676.loc = saved_1680.loc);
(env_1676.locForm = saved_1680.locForm);
}
})();
}
}
}
}
});
compile_dependency_1059;
refer_names_1061 = (function refer_names_1695(env_1696, names_1697, ns_name_1698) {
if (arguments.length !== 3) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "refer-names");
while (true) {
return (() => {
let i_1699 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1699, $$RT.alength(names_1697)))) {
(() => {
const sym_name_1700 = $$RT.aget(names_1697, i_1699);
return (env_1696.refers).set(sym_name_1700, ({ns: ns_name_1698, name: sym_name_1700}));
})();
const recur_1701 = $$RT.inc(i_1699);
i_1699 = recur_1701;
continue;
} else {
return null;
}
}
})();
}
});
refer_names_1061;
refer_defs_1062 = (function refer_defs_1702(env_1703, lib_1704) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "refer-defs");
while (true) {
{
const vals_1705 = Array.from((env_1703.defs).values());
return (() => {
let i_1706 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1706, $$RT.alength(vals_1705)))) {
(() => {
const var_info_1707 = $$RT.aget(vals_1705, i_1706);
return ($$RT.truthy((() => {
const and__175_1708 = $$RT.eq(var_info_1707.ns, lib_1704);
return ($$RT.truthy(and__175_1708) ? ((() => {
const and__176_1709 = $$RT.not(var_info_1707.private);
return ($$RT.truthy(and__176_1709) ? ($$RT.not(var_info_1707.macro)) : (and__176_1709));
})()) : (and__175_1708));
})()) ? ((env_1703.refers).set(var_info_1707.name, ({ns: lib_1704, name: var_info_1707.name}))) : (null));
})();
const recur_1710 = $$RT.inc(i_1706);
i_1706 = recur_1710;
continue;
} else {
return null;
}
}
})();
}
}
});
refer_defs_1062;
refer_macro_names_1063 = (function refer_macro_names_1711(env_1712, lib_1713) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "refer-macro-names");
while (true) {
{
const prefix_1714 = $$RT.str(lib_1713, "/");
const keys_1715 = Array.from((env_1712.macros).keys());
return (() => {
let i_1716 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1716, $$RT.alength(keys_1715)))) {
(() => {
const map_key_1717 = $$RT.aget(keys_1715, i_1716);
return ($$RT.truthy(map_key_1717.startsWith(prefix_1714)) ? ((() => {
const sym_name_1718 = map_key_1717.slice($$RT.alength(prefix_1714));
return (env_1712.refers).set(sym_name_1718, ({ns: lib_1713, name: sym_name_1718}));
})()) : (null));
})();
const recur_1719 = $$RT.inc(i_1716);
i_1716 = recur_1719;
continue;
} else {
return null;
}
}
})();
}
}
});
refer_macro_names_1063;
finish_require_1060 = (function finish_require_1720(env_1721, lib_1722, alias_name_1723, refer_1724, refer_all_1725) {
if (arguments.length !== 5) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "finish-require");
while (true) {
compile_dependency_1059(env_1721, lib_1722);
($$RT.truthy(alias_name_1723) ? ((env_1721.aliases).set(alias_name_1723, lib_1722)) : (null));
($$RT.truthy(refer_all_1725) ? (($$RT.truthy((() => {
const or__177_1726 = $$RT.eq(lib_1722, "cljs.core");
return ($$RT.truthy(or__177_1726) ? (or__177_1726) : ($$RT.eq(lib_1722, "clojure.core")));
})()) ? (refer_names_1061(env_1721, map_keys_987(clj_lisp_registry_1113.core_fns), "cljs.core")) : (($$RT.truthy($$RT.eq(clj_lisp_registry_1113.builtin_runtime_ns(lib_1722), "clojure_string")) ? (refer_names_1061(env_1721, map_keys_987(clj_lisp_registry_1113.string_fns), lib_1722)) : (($$RT.truthy($$RT.eq(clj_lisp_registry_1113.builtin_runtime_ns(lib_1722), "clojure_set")) ? (refer_names_1061(env_1721, map_keys_987(clj_lisp_registry_1113.set_fns), lib_1722)) : (($$RT.truthy($$RT.keyword("else")) ? ((() => {
refer_defs_1062(env_1721, lib_1722);
return refer_macro_names_1063(env_1721, lib_1722);
})()) : (null))))))))) : (null));
return (() => {
let i_1727 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1727, $$RT.alength(refer_1724)))) {
(() => {
const sym_name_1728 = $$RT.aget(refer_1724, i_1727);
return (env_1721.refers).set(sym_name_1728, ({ns: lib_1722, name: sym_name_1728}));
})();
const recur_1729 = $$RT.inc(i_1727);
i_1727 = recur_1729;
continue;
} else {
return null;
}
}
})();
}
});
finish_require_1060;
load_require_1064 = (function load_require_1730(env_1731, raw_spec_1732, refer_all_default_1733) {
if (arguments.length !== 3) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "load-require");
while (true) {
{
const spec_1734 = unquote_spec_1052(raw_spec_1732);
if ($$RT.truthy($$RT.isSymbol(spec_1734))) {
return finish_require_1060(env_1731, sym_ns_name_1051(spec_1734), null, new Array(), refer_all_default_1733);
} else {
if ($$RT.truthy($$RT.isVector(spec_1734))) {
{
const parts_1735 = forms_of_999(spec_1734);
const lib_1736 = sym_ns_name_1051($$RT.aget(parts_1735, 0));
const alias_name_1737 = $$RT.atom(null);
const refer_1738 = new Array();
const refer_all_1739 = $$RT.atom(($$RT.truthy(refer_all_default_1733) ? (true) : (false)));
(() => {
let i_1740 = 1;
while (true) {
if ($$RT.truthy($$RT.lt(i_1740, $$RT.alength(parts_1735)))) {
{
const opt_key_1741 = $$RT.aget(parts_1735, i_1740);
($$RT.truthy($$RT.isKeyword(opt_key_1741)) ? (null) : ((() => { throw new Error($$RT.str("Bad require option: ", $$RT.prStr(opt_key_1741))); })()));
if ($$RT.truthy($$RT.eq($$RT.name_(opt_key_1741), "as"))) {
{
const alias_sym_1742 = $$RT.aget(parts_1735, $$RT.inc(i_1740));
($$RT.truthy($$RT.isSymbol(alias_sym_1742)) ? (null) : ((() => { throw new Error(":as expects a symbol"); })()));
$$RT.reset(alias_name_1737, $$RT.name_(alias_sym_1742));
const recur_1743 = $$RT.add(i_1740, 2);
i_1740 = recur_1743;
continue;
}
} else {
if ($$RT.truthy((() => {
const or__178_1744 = $$RT.eq($$RT.name_(opt_key_1741), "refer");
return ($$RT.truthy(or__178_1744) ? (or__178_1744) : ($$RT.eq($$RT.name_(opt_key_1741), "refer-macros")));
})())) {
{
const names_1745 = $$RT.aget(parts_1735, $$RT.inc(i_1740));
($$RT.truthy((() => {
const and__179_1746 = $$RT.isKeyword(names_1745);
return ($$RT.truthy(and__179_1746) ? ($$RT.eq($$RT.name_(names_1745), "all")) : (and__179_1746));
})()) ? ($$RT.reset(refer_all_1739, true)) : ((() => {
const name_forms_1747 = forms_of_999(names_1745);
return (() => {
let j_1748 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(j_1748, $$RT.alength(name_forms_1747)))) {
(() => {
const item_1749 = $$RT.aget(name_forms_1747, j_1748);
return (() => {
($$RT.truthy($$RT.isSymbol(item_1749)) ? (null) : ((() => { throw new Error(":refer expects symbols"); })()));
return refer_1738.push($$RT.name_(item_1749));
})();
})();
const recur_1750 = $$RT.inc(j_1748);
j_1748 = recur_1750;
continue;
} else {
return null;
}
}
})();
})()));
const recur_1751 = $$RT.add(i_1740, 2);
i_1740 = recur_1751;
continue;
}
} else {
if ($$RT.truthy($$RT.eq($$RT.name_(opt_key_1741), "include-macros"))) {
const recur_1752 = $$RT.add(i_1740, 2);
i_1740 = recur_1752;
continue;
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
throw new Error($$RT.str("Unsupported require option: ", $$RT.name_(opt_key_1741)));
} else {
return null;
}
}
}
}
}
} else {
return null;
}
}
})();
return finish_require_1060(env_1731, lib_1736, $$RT.deref(alias_name_1737), refer_1738, $$RT.deref(refer_all_1739));
}
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
throw new Error($$RT.str("Bad require spec: ", $$RT.prStr(spec_1734)));
} else {
return null;
}
}
}
}
}
});
load_require_1064;
apply_refer_clojure_1065 = (function apply_refer_clojure_1753(env_1754, args_1755) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "apply-refer-clojure");
while (true) {
{
const only_1756 = $$RT.atom(null);
const exclude_1757 = new Set();
(() => {
let i_1758 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1758, $$RT.alength(args_1755)))) {
{
const opt_key_1759 = $$RT.aget(args_1755, i_1758);
($$RT.truthy($$RT.isKeyword(opt_key_1759)) ? (null) : ((() => { throw new Error("Bad refer-clojure clause"); })()));
if ($$RT.truthy($$RT.eq($$RT.name_(opt_key_1759), "exclude"))) {
{
const syms_1760 = forms_of_999($$RT.aget(args_1755, $$RT.inc(i_1758)));
(() => {
let j_1761 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(j_1761, $$RT.alength(syms_1760)))) {
exclude_1757.add($$RT.name_($$RT.aget(syms_1760, j_1761)));
const recur_1762 = $$RT.inc(j_1761);
j_1761 = recur_1762;
continue;
} else {
return null;
}
}
})();
const recur_1763 = $$RT.add(i_1758, 2);
i_1758 = recur_1763;
continue;
}
} else {
if ($$RT.truthy($$RT.eq($$RT.name_(opt_key_1759), "only"))) {
{
const syms_1764 = forms_of_999($$RT.aget(args_1755, $$RT.inc(i_1758)));
const names_1765 = new Array();
(() => {
let j_1766 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(j_1766, $$RT.alength(syms_1764)))) {
names_1765.push($$RT.name_($$RT.aget(syms_1764, j_1766)));
const recur_1767 = $$RT.inc(j_1766);
j_1766 = recur_1767;
continue;
} else {
return null;
}
}
})();
$$RT.reset(only_1756, names_1765);
const recur_1768 = $$RT.add(i_1758, 2);
i_1758 = recur_1768;
continue;
}
} else {
if ($$RT.truthy($$RT.eq($$RT.name_(opt_key_1759), "rename"))) {
const recur_1769 = $$RT.add(i_1758, 2);
i_1758 = recur_1769;
continue;
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
throw new Error($$RT.str("Unsupported refer-clojure option: ", $$RT.name_(opt_key_1759)));
} else {
return null;
}
}
}
}
}
} else {
return null;
}
}
})();
($$RT.truthy($$RT.deref(only_1756)) ? ((() => {
(() => {
const entries_1770 = Array.from((env_1754.refers).entries());
return (() => {
let i_1771 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1771, $$RT.alength(entries_1770)))) {
(() => {
const pair_1772 = $$RT.aget(entries_1770, i_1771);
const sym_name_1773 = $$RT.aget(pair_1772, 0);
const ref_1774 = $$RT.aget(pair_1772, 1);
return ($$RT.truthy((() => {
const or__180_1775 = $$RT.eq(ref_1774.ns, "cljs.core");
return ($$RT.truthy(or__180_1775) ? (or__180_1775) : ($$RT.eq(ref_1774.ns, "clojure.core")));
})()) ? ((env_1754.refers).delete(sym_name_1773)) : (null));
})();
const recur_1776 = $$RT.inc(i_1771);
i_1771 = recur_1776;
continue;
} else {
return null;
}
}
})();
})();
return (() => {
const names_1777 = $$RT.deref(only_1756);
return (() => {
let i_1778 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1778, $$RT.alength(names_1777)))) {
(() => {
const sym_name_1779 = $$RT.aget(names_1777, i_1778);
return (env_1754.refers).set(sym_name_1779, ({ns: "cljs.core", name: sym_name_1779}));
})();
const recur_1780 = $$RT.inc(i_1778);
i_1778 = recur_1780;
continue;
} else {
return null;
}
}
})();
})();
})()) : (null));
{
const excluded_1781 = Array.from(exclude_1757);
return (() => {
let i_1782 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1782, $$RT.alength(excluded_1781)))) {
(() => {
const sym_name_1783 = $$RT.aget(excluded_1781, i_1782);
const ref_1784 = (env_1754.refers).get(sym_name_1783);
return ($$RT.truthy((() => {
const and__181_1785 = ref_1784;
return ($$RT.truthy(and__181_1785) ? ((() => {
const or__182_1786 = $$RT.eq(ref_1784.ns, "cljs.core");
return ($$RT.truthy(or__182_1786) ? (or__182_1786) : ($$RT.eq(ref_1784.ns, "clojure.core")));
})()) : (and__181_1785));
})()) ? ((env_1754.refers).delete(sym_name_1783)) : (null));
})();
const recur_1787 = $$RT.inc(i_1782);
i_1782 = recur_1787;
continue;
} else {
return null;
}
}
})();
}
}
}
});
apply_refer_clojure_1065;
compile_ns_1066 = (function compile_ns_1788(env_1789, items_1790) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-ns");
while (true) {
(env_1789.ns = sym_ns_name_1051($$RT.aget(items_1790, 1)));
(env_1789.moduleNs = env_1789.ns);
(env_1789.aliases = new Map());
(env_1789.refers = default_refers_988());
(() => {
const roots_1791 = infer_roots_1055(env_1789.file, env_1789.ns);
return (() => {
let i_1792 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1792, $$RT.alength(roots_1791)))) {
(() => {
const resolved_1793 = node_path_973.resolve($$RT.aget(roots_1791, i_1792));
return ($$RT.truthy(array_has_QMARK__1053(env_1789.sourcePaths, resolved_1793)) ? (null) : ((env_1789.sourcePaths).unshift(resolved_1793)));
})();
const recur_1794 = $$RT.inc(i_1792);
i_1792 = recur_1794;
continue;
} else {
return null;
}
}
})();
})();
{
const after_doc_1795 = ($$RT.truthy($$RT.isString($$RT.aget(items_1790, 2))) ? (3) : (2));
const start_1796 = ($$RT.truthy($$RT.isMap($$RT.aget(items_1790, after_doc_1795))) ? ($$RT.inc(after_doc_1795)) : (after_doc_1795));
return (() => {
let i_1797 = start_1796;
while (true) {
if ($$RT.truthy($$RT.lt(i_1797, $$RT.alength(items_1790)))) {
(() => {
const clause_1798 = unquote_spec_1052($$RT.aget(items_1790, i_1797));
const parts_1799 = forms_of_999(clause_1798);
const head_1800 = $$RT.aget(parts_1799, 0);
return (() => {
($$RT.truthy($$RT.isKeyword(head_1800)) ? (null) : ((() => { throw new Error("ns clause must start with a keyword"); })()));
return ($$RT.truthy((() => {
const or__183_1801 = $$RT.eq($$RT.name_(head_1800), "require");
return ($$RT.truthy(or__183_1801) ? (or__183_1801) : ($$RT.eq($$RT.name_(head_1800), "require-macros")));
})()) ? ((() => {
let j_1802 = 1;
while (true) {
if ($$RT.truthy($$RT.lt(j_1802, $$RT.alength(parts_1799)))) {
load_require_1064(env_1789, $$RT.aget(parts_1799, j_1802), false);
const recur_1803 = $$RT.inc(j_1802);
j_1802 = recur_1803;
continue;
} else {
return null;
}
}
})()) : (($$RT.truthy($$RT.eq($$RT.name_(head_1800), "use")) ? ((() => {
let j_1804 = 1;
while (true) {
if ($$RT.truthy($$RT.lt(j_1804, $$RT.alength(parts_1799)))) {
load_require_1064(env_1789, $$RT.aget(parts_1799, j_1804), true);
const recur_1805 = $$RT.inc(j_1804);
j_1804 = recur_1805;
continue;
} else {
return null;
}
}
})()) : (($$RT.truthy($$RT.eq($$RT.name_(head_1800), "refer-clojure")) ? (apply_refer_clojure_1065(env_1789, parts_1799.slice(1))) : (($$RT.truthy($$RT.eq($$RT.name_(head_1800), "import")) ? (null) : (($$RT.truthy($$RT.keyword("else")) ? ((() => { throw new Error($$RT.str("Unsupported ns clause: ", $$RT.name_(head_1800))); })()) : (null))))))))));
})();
})();
const recur_1806 = $$RT.inc(i_1797);
i_1797 = recur_1806;
continue;
} else {
return null;
}
}
})();
}
}
});
compile_ns_1066;
compile_dot_method_1067 = (function compile_dot_method_1807(env_1808, member_1809, args_1810) {
if (arguments.length !== 3) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-dot-method");
while (true) {
($$RT.truthy($$RT.eq(member_1809, "")) ? ((() => { throw new Error("Missing method name"); })()) : (null));
($$RT.truthy($$RT.eq($$RT.alength(args_1810), 0)) ? ((() => { throw new Error($$RT.str("Missing object in call of .", member_1809)); })()) : (null));
{
const obj_1811 = compile_expr_1022(env_1808, $$RT.aget(args_1810, 0));
if ($$RT.truthy(member_1809.startsWith("-"))) {
($$RT.truthy($$RT.notEq($$RT.alength(args_1810), 1)) ? ((() => { throw new Error("Property access takes one object"); })()) : (null));
return member_expr_1007(obj_1811, member_1809.slice(1), null);
} else {
return member_expr_1007(obj_1811, member_1809, compile_many_1021(env_1808, args_1810.slice(1)));
}
}
}
});
compile_dot_method_1067;
compile_dot_1068 = (function compile_dot_1812(env_1813, items_1814) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-dot");
while (true) {
($$RT.truthy($$RT.lt($$RT.alength(items_1814), 3)) ? ((() => { throw new Error(". requires an object and a member"); })()) : (null));
{
const obj_1815 = compile_expr_1022(env_1813, $$RT.aget(items_1814, 1));
const member_1816 = $$RT.aget(items_1814, 2);
if ($$RT.truthy($$RT.isSymbol(member_1816))) {
if ($$RT.truthy(($$RT.name_(member_1816)).startsWith("-"))) {
return member_expr_1007(obj_1815, ($$RT.name_(member_1816)).slice(1), null);
} else {
return member_expr_1007(obj_1815, $$RT.name_(member_1816), compile_many_1021(env_1813, items_1814.slice(3)));
}
} else {
if ($$RT.truthy(clj_lisp_util_1127.call_form_QMARK_(member_1816))) {
{
const parts_1817 = forms_of_999(member_1816);
const head_1818 = $$RT.aget(parts_1817, 0);
($$RT.truthy($$RT.isSymbol(head_1818)) ? (null) : ((() => { throw new Error(". member must be a symbol"); })()));
{
const args_1819 = new Array();
const left_1820 = parts_1817.slice(1);
const right_1821 = items_1814.slice(3);
(() => {
let i_1822 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1822, $$RT.alength(left_1820)))) {
args_1819.push(compile_expr_1022(env_1813, $$RT.aget(left_1820, i_1822)));
const recur_1823 = $$RT.inc(i_1822);
i_1822 = recur_1823;
continue;
} else {
return null;
}
}
})();
(() => {
let i_1824 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1824, $$RT.alength(right_1821)))) {
args_1819.push(compile_expr_1022(env_1813, $$RT.aget(right_1821, i_1824)));
const recur_1825 = $$RT.inc(i_1824);
i_1824 = recur_1825;
continue;
} else {
return null;
}
}
})();
return member_expr_1007(obj_1815, $$RT.name_(head_1818), args_1819);
}
}
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
throw new Error(". member must be a symbol");
} else {
return null;
}
}
}
}
}
});
compile_dot_1068;
compile_new_1069 = (function compile_new_1826(env_1827, items_1828) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-new");
while (true) {
($$RT.truthy($$RT.lt($$RT.alength(items_1828), 2)) ? ((() => { throw new Error("new requires a constructor"); })()) : (null));
{
const klass_1829 = $$RT.aget(items_1828, 1);
const ctor_1832 = ($$RT.truthy((() => {
const and__184_1830 = $$RT.isSymbol(klass_1829);
return ($$RT.truthy(and__184_1830) ? ($$RT.eq($$RT.namespace_(klass_1829), "js")) : (and__184_1830));
})()) ? ((() => {
const ctor_name_1831 = ($$RT.name_(klass_1829)).replace(new RegExp("\\.$", ""), "");
return (() => {
($$RT.truthy(js_path_QMARK__1003(ctor_name_1831)) ? (null) : ((() => { throw new Error($$RT.str("Invalid JavaScript constructor: js/", $$RT.name_(klass_1829))); })()));
return ctor_name_1831;
})();
})()) : (($$RT.truthy($$RT.isSymbol(klass_1829)) ? ((resolve_symbol_1013(env_1827, klass_1829)).expr) : (($$RT.truthy($$RT.keyword("else")) ? (compile_expr_1022(env_1827, klass_1829)) : (null))))));
const args_1833 = compile_many_1021(env_1827, items_1828.slice(2));
return $$RT.str("new ", wrap_expr_1005(ctor_1832), "(", join_with_1083(", ", args_1833), ")");
}
}
});
compile_new_1069;
assign_target_1070 = (function assign_target_1834(env_1835, form_1836) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "assign-target");
while (true) {
if ($$RT.truthy($$RT.isSymbol(form_1836))) {
if ($$RT.truthy((() => {
const and__185_1837 = $$RT.isNil($$RT.namespace_(form_1836));
return ($$RT.truthy(and__185_1837) ? (lookup_local_1002(env_1835, $$RT.name_(form_1836))) : (and__185_1837));
})())) {
throw new Error("set! of a local is not supported");
} else {
if ($$RT.truthy($$RT.eq($$RT.namespace_(form_1836), "js"))) {
if ($$RT.truthy(js_path_QMARK__1003($$RT.name_(form_1836)))) {
return $$RT.name_(form_1836);
} else {
throw new Error($$RT.str("Invalid JavaScript assignment: js/", $$RT.name_(form_1836)));
}
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
throw new Error("set! target must be a JavaScript property");
} else {
return null;
}
}
}
} else {
if ($$RT.truthy($$RT.not(clj_lisp_util_1127.call_form_QMARK_(form_1836)))) {
throw new Error("set! target must be a JavaScript property");
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
{
const items_1838 = forms_of_999(form_1836);
const head_1839 = $$RT.aget(items_1838, 0);
if ($$RT.truthy((() => {
const and__186_1840 = $$RT.isSymbol(head_1839);
return ($$RT.truthy(and__186_1840) ? ((() => {
const and__187_1841 = $$RT.isNil($$RT.namespace_(head_1839));
return ($$RT.truthy(and__187_1841) ? (($$RT.name_(head_1839)).startsWith(".-")) : (and__187_1841));
})()) : (and__186_1840));
})())) {
return member_expr_1007(compile_expr_1022(env_1835, $$RT.aget(items_1838, 1)), ($$RT.name_(head_1839)).slice(2), null);
} else {
if ($$RT.truthy((() => {
const and__188_1842 = $$RT.isSymbol(head_1839);
return ($$RT.truthy(and__188_1842) ? ($$RT.eq($$RT.name_(head_1839), ".")) : (and__188_1842));
})())) {
{
const member_1843 = $$RT.aget(items_1838, 2);
($$RT.truthy($$RT.isSymbol(member_1843)) ? (null) : ((() => { throw new Error("set! member must be a symbol"); })()));
return member_expr_1007(compile_expr_1022(env_1835, $$RT.aget(items_1838, 1)), ($$RT.truthy(($$RT.name_(member_1843)).startsWith("-")) ? (($$RT.name_(member_1843)).slice(1)) : ($$RT.name_(member_1843))), null);
}
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
throw new Error("set! target must be a JavaScript property");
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
}
}
});
assign_target_1070;
compile_set_1071 = (function compile_set_1844(env_1845, items_1846) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-set");
while (true) {
($$RT.truthy($$RT.notEq($$RT.alength(items_1846), 3)) ? ((() => { throw new Error("set! requires a target and a value"); })()) : (null));
return $$RT.str("(", assign_target_1070(env_1845, $$RT.aget(items_1846, 1)), " = ", compile_expr_1022(env_1845, $$RT.aget(items_1846, 2)), ")");
}
});
compile_set_1071;
catch_type_1073 = (function catch_type_1847(env_1848, form_1849) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "catch-type");
while (true) {
if ($$RT.truthy((() => {
const and__189_1850 = $$RT.isSymbol(form_1849);
return ($$RT.truthy(and__189_1850) ? ($$RT.eq($$RT.namespace_(form_1849), "js")) : (and__189_1850));
})())) {
{
const ctor_name_1851 = ($$RT.name_(form_1849)).replace(new RegExp("\\.$", ""), "");
($$RT.truthy(js_path_QMARK__1003(ctor_name_1851)) ? (null) : ((() => { throw new Error($$RT.str("Invalid catch type: js/", $$RT.name_(form_1849))); })()));
return ctor_name_1851;
}
} else {
if ($$RT.truthy((() => {
const and__190_1852 = $$RT.isSymbol(form_1849);
return ($$RT.truthy(and__190_1852) ? ((() => {
const and__191_1853 = $$RT.isNil($$RT.namespace_(form_1849));
return ($$RT.truthy(and__191_1853) ? (js_path_QMARK__1003($$RT.name_(form_1849))) : (and__191_1853));
})()) : (and__190_1852));
})())) {
return $$RT.name_(form_1849);
} else {
if ($$RT.truthy($$RT.isSymbol(form_1849))) {
return (resolve_symbol_1013(env_1848, form_1849)).expr;
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
throw new Error("catch type must be a class");
} else {
return null;
}
}
}
}
}
});
catch_type_1073;
compile_try_1072 = (function compile_try_1854(env_1855, items_1856) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-try");
while (true) {
{
const body_1857 = new Array();
const catches_1858 = new Array();
const fin_1859 = $$RT.atom(null);
(() => {
let i_1860 = 1;
while (true) {
if ($$RT.truthy($$RT.lt(i_1860, $$RT.alength(items_1856)))) {
(() => {
const item_1861 = $$RT.aget(items_1856, i_1860);
return ($$RT.truthy(special_call_QMARK__1001(item_1861, "catch")) ? (catches_1858.push(item_1861)) : (($$RT.truthy(special_call_QMARK__1001(item_1861, "finally")) ? ((() => {
($$RT.truthy($$RT.deref(fin_1859)) ? ((() => { throw new Error("try allows only one finally"); })()) : (null));
return $$RT.reset(fin_1859, item_1861);
})()) : (($$RT.truthy($$RT.keyword("else")) ? (body_1857.push(item_1861)) : (null))))));
})();
const recur_1862 = $$RT.inc(i_1860);
i_1860 = recur_1862;
continue;
} else {
return null;
}
}
})();
if ($$RT.truthy((() => {
const and__192_1863 = $$RT.eq($$RT.alength(catches_1858), 0);
return ($$RT.truthy(and__192_1863) ? ($$RT.isNil($$RT.deref(fin_1859))) : (and__192_1863));
})())) {
return compile_body_expr_1028(env_1855, body_1857);
} else {
{
const ex_1864 = fresh_998(env_1855, "e");
const body_expr_1865 = compile_body_expr_1028(env_1855, body_1857);
const catch_text_1876 = ($$RT.truthy($$RT.eq($$RT.alength(catches_1858), 0)) ? ("") : ((() => {
const lines_1866 = new Array();
return (() => {
(() => {
let i_1867 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1867, $$RT.alength(catches_1858)))) {
(() => {
const parts_1868 = forms_of_999($$RT.aget(catches_1858, i_1867));
const klass_1869 = catch_type_1073(env_1855, $$RT.aget(parts_1868, 1));
const binding_1870 = $$RT.aget(parts_1868, 2);
return (() => {
($$RT.truthy((() => {
const and__193_1871 = $$RT.isSymbol(binding_1870);
return ($$RT.truthy(and__193_1871) ? ($$RT.isNil($$RT.namespace_(binding_1870))) : (and__193_1871));
})()) ? (null) : ((() => { throw new Error("catch binding must be a simple symbol"); })()));
return (() => {
const local_1872 = fresh_998(env_1855, $$RT.name_(binding_1870));
const inner_1874 = with_locals_1029(env_1855, (function fn_1873() {
if (arguments.length !== 0) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn");
while (true) {
((env_1855.locals).at(-1)).set($$RT.name_(binding_1870), ({js: local_1872}));
return compile_body_expr_1028(env_1855, parts_1868.slice(3));
}
}));
return lines_1866.push($$RT.str("if (", ex_1864, " instanceof ", klass_1869, ") {\nconst ", local_1872, " = ", ex_1864, ";\nreturn ", inner_1874, ";\n}"));
})();
})();
})();
const recur_1875 = $$RT.inc(i_1867);
i_1867 = recur_1875;
continue;
} else {
return null;
}
}
})();
lines_1866.push($$RT.str("throw ", ex_1864, ";"));
return $$RT.str(" catch (", ex_1864, ") {\n", join_with_1083("\n", lines_1866), "\n}");
})();
})()));
const fin_text_1881 = ($$RT.truthy($$RT.deref(fin_1859)) ? ((() => {
const parts_1877 = (forms_of_999($$RT.deref(fin_1859))).slice(1);
const lines_1878 = new Array();
return (() => {
(() => {
let i_1879 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1879, $$RT.alength(parts_1877)))) {
lines_1878.push($$RT.str(compile_expr_1022(env_1855, $$RT.aget(parts_1877, i_1879)), ";"));
const recur_1880 = $$RT.inc(i_1879);
i_1879 = recur_1880;
continue;
} else {
return null;
}
}
})();
return $$RT.str(" finally {\n", join_with_1083("\n", lines_1878), "\n}");
})();
})()) : (""));
return $$RT.str("(() => {\ntry {\nreturn ", body_expr_1865, ";\n}", catch_text_1876, fin_text_1881, "\n})()");
}
}
}
}
});
compile_try_1072;
compile_top_form_1074 = (function compile_top_form_1882(env_1883, form_1884) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-top-form");
while (true) {
{
const raw_1885 = clj_lisp_util_1127.realize(form_1884);
return with_loc_996(env_1883, raw_1885, (function fn_1886(_own_1887) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn");
while (true) {
{
const expanded_1888 = expand_form_1009(env_1883, raw_1885);
if ($$RT.truthy(special_call_QMARK__1001(expanded_1888, "do"))) {
{
const items_1889 = (forms_of_999(expanded_1888)).slice(1);
if ($$RT.truthy($$RT.eq($$RT.alength(items_1889), 0))) {
return "null";
} else {
return (() => {
let i_1890 = 0;
let expr_1891 = "null";
while (true) {
if ($$RT.truthy($$RT.gte(i_1890, $$RT.alength(items_1889)))) {
return expr_1891;
} else {
{
const next_expr_1892 = compile_top_form_1882(env_1883, $$RT.aget(items_1889, i_1890));
($$RT.truthy($$RT.lt(i_1890, $$RT.dec($$RT.alength(items_1889)))) ? ((env_1883.statements).push($$RT.str(next_expr_1892, ";"))) : (null));
const recur_1893 = $$RT.inc(i_1890);
const recur_1894 = next_expr_1892;
i_1890 = recur_1893;
expr_1891 = recur_1894;
continue;
}
}
}
})();
}
}
} else {
if ($$RT.truthy(special_call_QMARK__1001(expanded_1888, "def"))) {
return compile_def_1049(env_1883, forms_of_999(expanded_1888));
} else {
if ($$RT.truthy(special_call_QMARK__1001(expanded_1888, "defmacro"))) {
return compile_defmacro_1050(env_1883, forms_of_999(expanded_1888));
} else {
if ($$RT.truthy(special_call_QMARK__1001(expanded_1888, "ns"))) {
compile_ns_1066(env_1883, forms_of_999(expanded_1888));
return "null";
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
return compile_expr_1022(env_1883, expanded_1888);
} else {
return null;
}
}
}
}
}
}
}
}));
}
}
});
compile_top_form_1074;
compile_program_1075 = (function compile_program_1895(env_1896, source_1897) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-program");
while (true) {
(env_1896.source = ($$RT.truthy($$RT.isNil(source_1897)) ? ("null") : ($$RT.str(source_1897))));
{
const r_1899 = clj_lisp_reader_1898.make_reader(env_1896.source, env_1896);
return (() => {
let pending_1900 = "null";
let seen_1901 = false;
while (true) {
{
const form_1902 = clj_lisp_reader_1898.read(r_1899);
if ($$RT.truthy($$RT.identical(form_1902, clj_lisp_reader_1898.eof))) {
return pending_1900;
} else {
($$RT.truthy(seen_1901) ? ((env_1896.statements).push($$RT.str(pending_1900, ";"))) : (null));
const recur_1903 = compile_top_form_1074(env_1896, form_1902);
const recur_1904 = true;
pending_1900 = recur_1903;
seen_1901 = recur_1904;
continue;
}
}
}
})();
}
}
});
compile_program_1075;
rel_import_1076 = (function rel_import_1905(from_file_1906, to_file_1907) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "rel-import");
while (true) {
{
const rel0_1908 = node_path_973.relative(node_path_973.dirname(from_file_1906), to_file_1907);
const rel_1909 = ($$RT.truthy(rel0_1908.startsWith(".")) ? (rel0_1908) : ($$RT.str("./", rel0_1908)));
return join_with_1083("/", rel_1909.split(node_path_973.sep));
}
}
});
rel_import_1076;
emit_exports_1077 = (function emit_exports_1910(env_1911) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "emit-exports");
while (true) {
{
const seen_1912 = new Set();
const specs_1913 = new Array();
(() => {
let i_1914 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1914, $$RT.alength(env_1911.definedHere)))) {
(() => {
const var_info_1915 = (env_1911.defs).get($$RT.aget(env_1911.definedHere, i_1914));
return ($$RT.truthy((() => {
const and__194_1916 = var_info_1915;
return ($$RT.truthy(and__194_1916) ? ((() => {
const and__195_1917 = $$RT.not(var_info_1915.private);
return ($$RT.truthy(and__195_1917) ? ((() => {
const and__196_1918 = $$RT.not(var_info_1915.macro);
return ($$RT.truthy(and__196_1918) ? ((() => {
const and__197_1919 = var_info_1915.js;
return ($$RT.truthy(and__197_1919) ? ($$RT.not(seen_1912.has(var_info_1915.js))) : (and__197_1919));
})()) : (and__196_1918));
})()) : (and__195_1917));
})()) : (and__194_1916));
})()) ? ((() => {
seen_1912.add(var_info_1915.js);
return specs_1913.push($$RT.str(var_info_1915.js, " as ", var_info_1915.exportName));
})()) : (null));
})();
const recur_1920 = $$RT.inc(i_1914);
i_1914 = recur_1920;
continue;
} else {
return null;
}
}
})();
return specs_1913;
}
}
});
emit_exports_1077;
encode_vlq_1078 = (function encode_vlq_1921(value_1922) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "encode-vlq");
while (true) {
return (() => {
let vlq_1923 = ($$RT.truthy($$RT.isNeg(value_1922)) ? ($$RT.bitOr($$RT.bitShiftLeft($$RT.sub(value_1922), 1), 1)) : ($$RT.bitShiftLeft(value_1922, 1)));
let out_1924 = "";
while (true) {
{
const digit_1925 = $$RT.bitAnd(vlq_1923, 31);
const next_vlq_1926 = $$RT.bitShiftRight(vlq_1923, 5);
const more_1927 = $$RT.isPos(next_vlq_1926);
const piece_1928 = $$RT.aget(vlq_chars_982, ($$RT.truthy(more_1927) ? ($$RT.bitOr(digit_1925, 32)) : (digit_1925)));
if ($$RT.truthy(more_1927)) {
const recur_1929 = next_vlq_1926;
const recur_1930 = $$RT.str(out_1924, piece_1928);
vlq_1923 = recur_1929;
out_1924 = recur_1930;
continue;
} else {
return $$RT.str(out_1924, piece_1928);
}
}
}
})();
}
});
encode_vlq_1078;
decode_markers_1079 = (function decode_markers_1931(raw_1932, locs_1933) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "decode-markers");
while (true) {
{
const parts_1934 = new Array();
const by_line_1935 = new Array();
return (() => {
let i_1936 = 0;
let line_1937 = 0;
let col_1938 = 0;
while (true) {
if ($$RT.truthy($$RT.gte(i_1936, $$RT.alength(raw_1932)))) {
return ({code: parts_1934.join(""), byLine: by_line_1935});
} else {
if ($$RT.truthy($$RT.eq(raw_1932.charCodeAt(i_1936), 57344))) {
{
const end_1939 = raw_1932.indexOf(marker_close_984, i_1936);
if ($$RT.truthy($$RT.lt(end_1939, 0))) {
return ({code: parts_1934.join(""), byLine: by_line_1935});
} else {
{
const loc_1940 = $$RT.aget(locs_1933, Number(raw_1932.slice($$RT.inc(i_1936), end_1939)));
($$RT.truthy(loc_1940) ? ((() => {
($$RT.truthy($$RT.aget(by_line_1935, line_1937)) ? (null) : ($$RT.aset(by_line_1935, line_1937, new Map())));
return ($$RT.aget(by_line_1935, line_1937)).set(col_1938, ({line: $$RT.dec(loc_1940.line), column: Math.max(0, $$RT.dec(loc_1940.column))}));
})()) : (null));
const recur_1941 = $$RT.inc(end_1939);
const recur_1942 = line_1937;
const recur_1943 = col_1938;
i_1936 = recur_1941;
line_1937 = recur_1942;
col_1938 = recur_1943;
continue;
}
}
}
} else {
{
const ch_1944 = $$RT.aget(raw_1932, i_1936);
parts_1934.push(ch_1944);
if ($$RT.truthy($$RT.eq(ch_1944, "\n"))) {
const recur_1945 = $$RT.inc(i_1936);
const recur_1946 = $$RT.inc(line_1937);
const recur_1947 = 0;
i_1936 = recur_1945;
line_1937 = recur_1946;
col_1938 = recur_1947;
continue;
} else {
const recur_1948 = $$RT.inc(i_1936);
const recur_1949 = line_1937;
const recur_1950 = $$RT.inc(col_1938);
i_1936 = recur_1948;
line_1937 = recur_1949;
col_1938 = recur_1950;
continue;
}
}
}
}
}
})();
}
}
});
decode_markers_1079;
encode_mappings_1080 = (function encode_mappings_1951(by_line_1952) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "encode-mappings");
while (true) {
{
const lines_1953 = new Array();
const src_line_1954 = $$RT.atom(0);
const src_col_1955 = $$RT.atom(0);
(() => {
let i_1956 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1956, $$RT.alength(by_line_1952)))) {
(() => {
const line_map_1957 = $$RT.aget(by_line_1952, i_1956);
const segs_1962 = ($$RT.truthy(line_map_1957) ? ((() => {
const entries_1958 = Array.from(line_map_1957.entries());
return (() => {
entries_1958.sort((function fn_1959(a_1960, b_1961) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn");
while (true) {
return $$RT.sub($$RT.aget(a_1960, 0), $$RT.aget(b_1961, 0));
}
}));
return entries_1958;
})();
})()) : (new Array()));
const parts_1963 = new Array();
const gen_col_1964 = $$RT.atom(0);
return (() => {
(() => {
let j_1965 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(j_1965, $$RT.alength(segs_1962)))) {
(() => {
const pair_1966 = $$RT.aget(segs_1962, j_1965);
const col_1967 = $$RT.aget(pair_1966, 0);
const loc_1968 = $$RT.aget(pair_1966, 1);
return (() => {
parts_1963.push($$RT.str(encode_vlq_1078($$RT.sub(col_1967, $$RT.deref(gen_col_1964))), encode_vlq_1078(0), encode_vlq_1078($$RT.sub(loc_1968.line, $$RT.deref(src_line_1954))), encode_vlq_1078($$RT.sub(loc_1968.column, $$RT.deref(src_col_1955)))));
$$RT.reset(gen_col_1964, col_1967);
$$RT.reset(src_line_1954, loc_1968.line);
return $$RT.reset(src_col_1955, loc_1968.column);
})();
})();
const recur_1969 = $$RT.inc(j_1965);
j_1965 = recur_1969;
continue;
} else {
return null;
}
}
})();
return lines_1953.push(join_with_1083(",", parts_1963));
})();
})();
const recur_1970 = $$RT.inc(i_1956);
i_1956 = recur_1970;
continue;
} else {
return null;
}
}
})();
(() => {

while (true) {
if ($$RT.truthy((() => {
const and__198_1971 = $$RT.isPos($$RT.alength(lines_1953));
return ($$RT.truthy(and__198_1971) ? ($$RT.eq($$RT.aget(lines_1953, $$RT.dec($$RT.alength(lines_1953))), "")) : (and__198_1971));
})())) {
lines_1953.pop();
continue;
} else {
return null;
}
}
})();
return join_with_1083(";", lines_1953);
}
}
});
encode_mappings_1080;
emit_module_1081 = (function emit_module_1972(env_1973, out_file_1974) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "emit-module");
while (true) {
{
const lines_1975 = new Array();
lines_1975.push($$RT.str("import * as $$RT from ", JSON.stringify(rel_import_1076(out_file_1974, runtime_file_975)), ";"));
(() => {
let i_1976 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1976, $$RT.alength(env_1973.imports)))) {
(() => {
const dep_1977 = $$RT.aget(env_1973.imports, i_1976);
return lines_1975.push($$RT.str("import * as ", dep_1977.local, " from ", JSON.stringify(rel_import_1076(out_file_1974, dep_1977.file)), ";"));
})();
const recur_1978 = $$RT.inc(i_1976);
i_1976 = recur_1978;
continue;
} else {
return null;
}
}
})();
(() => {
let i_1979 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_1979, $$RT.alength(env_1973.statements)))) {
lines_1975.push($$RT.aget(env_1973.statements, i_1979));
const recur_1980 = $$RT.inc(i_1979);
i_1979 = recur_1980;
continue;
} else {
return null;
}
}
})();
(() => {
const specs_1981 = emit_exports_1077(env_1973);
return ($$RT.truthy($$RT.isPos($$RT.alength(specs_1981))) ? (lines_1975.push($$RT.str("export { ", join_with_1083(", ", specs_1981), " };"))) : (null));
})();
{
const raw_1982 = $$RT.str(join_with_1083("\n", lines_1975), "\n");
const decoded_1983 = decode_markers_1079(raw_1982, env_1973.locs);
const mappings_1985 = ($$RT.truthy((() => {
const and__199_1984 = env_1973.file;
return ($$RT.truthy(and__199_1984) ? ($$RT.isPos($$RT.alength(decoded_1983.byLine))) : (and__199_1984));
})()) ? (encode_mappings_1080(decoded_1983.byLine)) : (""));
if ($$RT.truthy((() => {
const or__200_1986 = $$RT.not(env_1973.file);
return ($$RT.truthy(or__200_1986) ? (or__200_1986) : ($$RT.eq(mappings_1985, "")));
})())) {
return ({code: decoded_1983.code, map: null});
} else {
{
const rel_1987 = join_with_1083("/", (node_path_973.relative(node_path_973.dirname(out_file_1974), env_1973.file)).split(node_path_973.sep));
const source_map_1989 = ({version: 3, file: node_path_973.basename(out_file_1974), sources: [rel_1987], sourcesContent: [(() => {
const or__201_1988 = env_1973.source;
return ($$RT.truthy(or__201_1988) ? (or__201_1988) : (""));
})()], names: [], mappings: mappings_1985});
return ({code: $$RT.str(decoded_1983.code, "//# sourceMappingURL=", node_path_973.basename(out_file_1974), ".map\n"), map: source_map_1989});
}
}
}
}
}
});
emit_module_1081;
write_module_1082 = (function write_module_1990(env_1991, out_file_1992) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "write-module");
while (true) {
{
const emitted_1993 = emit_module_1081(env_1991, out_file_1992);
node_fs_974.writeFileSync(out_file_1992, emitted_1993.code);
($$RT.truthy(emitted_1993.map) ? (node_fs_974.writeFileSync($$RT.str(out_file_1992, ".map"), JSON.stringify(emitted_1993.map))) : (null));
return emitted_1993;
}
}
});
write_module_1082;
execute_1084 = (function execute_1994() {
if (arguments.length < 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "execute");
let source_1995 = arguments[0];
let args_1996 = $$RT.seq(Array.prototype.slice.call(arguments, 1));
while (true) {
{
const options_1998 = (() => {
const or__202_1997 = $$RT.first(args_1996);
return ($$RT.truthy(or__202_1997) ? (or__202_1997) : (({})));
})();
const given_1999 = opt_985(options_1998, $$RT.keyword("env"), "env");
const env_2001 = ($$RT.truthy(given_1999) ? (given_1999) : (create_env_989(({mode: (() => {
const or__203_2000 = opt_985(options_1998, $$RT.keyword("mode"), "mode");
return ($$RT.truthy(or__203_2000) ? (or__203_2000) : ("eval"));
})(), vars: opt_985(options_1998, $$RT.keyword("vars"), "vars"), sourcePaths: opt_985(options_1998, $$RT.keyword("source-paths"), "sourcePaths"), outDir: opt_985(options_1998, $$RT.keyword("out-dir"), "outDir"), file: opt_985(options_1998, $$RT.keyword("file"), "file")}))));
(env_2001.nextUnit = $$RT.inc(env_2001.nextUnit));
(env_2001.unit = env_2001.nextUnit);
{
const snap_2002 = snapshot_env_990(env_2001);
const start_2003 = $$RT.alength(env_2001.statements);
const last_2006 = (() => {
try {
return compile_program_1075(env_2001, source_1995);
} catch (e_2004) {
if (e_2004 instanceof Error) {
const error_2005 = e_2004;
return (() => {
restore_env_991(env_2001, snap_2002);
return (() => { throw error_2005; })();
})();
}
throw e_2004;
}
})();
const code_2007 = $$RT.str(join_with_1083("\n", (env_2001.statements).slice(start_2003)), "\nreturn ", last_2006, ";");
const f_2010 = (() => {
try {
return new Function("rt", "vars", code_2007);
} catch (e_2008) {
if (e_2008 instanceof Error) {
const error_2009 = e_2008;
return (() => {
restore_env_991(env_2001, snap_2002);
return (() => { throw new Error($$RT.str(error_2009.message, "\n--- generated ---\n", code_2007)); })();
})();
}
throw e_2008;
}
})();
return f_2010($$RT.runtimeNamespace(), env_2001.vars);
}
}
}
});
execute_1084;
transpile_1085 = (function transpile_2011() {
if (arguments.length < 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "transpile");
let source_2012 = arguments[0];
let args_2013 = $$RT.seq(Array.prototype.slice.call(arguments, 1));
while (true) {
{
const options_2015 = (() => {
const or__204_2014 = $$RT.first(args_2013);
return ($$RT.truthy(or__204_2014) ? (or__204_2014) : (({})));
})();
const output_file_2018 = (() => {
const or__205_2016 = opt_985(options_2015, $$RT.keyword("output-file"), "outputFile");
return ($$RT.truthy(or__205_2016) ? (or__205_2016) : (node_path_973.join((() => {
const or__206_2017 = opt_985(options_2015, $$RT.keyword("out-dir"), "outDir");
return ($$RT.truthy(or__206_2017) ? (or__206_2017) : ("out"));
})(), "program.js")));
})();
const out_dir_2020 = (() => {
const or__207_2019 = opt_985(options_2015, $$RT.keyword("out-dir"), "outDir");
return ($$RT.truthy(or__207_2019) ? (or__207_2019) : (node_path_973.dirname(output_file_2018)));
})();
const file_2021 = opt_985(options_2015, $$RT.keyword("file"), "file");
const base_2022 = opt_985(options_2015, $$RT.keyword("source-paths"), "sourcePaths");
const paths_2023 = ($$RT.truthy(base_2022) ? (clj_lisp_util_1127.to_array(base_2022)) : ([process.cwd()]));
($$RT.truthy(file_2021) ? (paths_2023.unshift(node_path_973.dirname(node_path_973.resolve(file_2021)))) : (null));
{
const env_2024 = create_env_989(({mode: "module", outDir: out_dir_2020, file: file_2021, sourcePaths: paths_2023}));
const snap_2025 = snapshot_env_990(env_2024);
return (() => {
try {
return (() => {
const last_2027 = compile_program_1075(env_2024, source_2012);
return (() => {
($$RT.truthy($$RT.notEq(last_2027, "null")) ? ((env_2024.statements).push($$RT.str(last_2027, ";"))) : (null));
return (() => {
const emitted_2028 = emit_module_1081(env_2024, output_file_2018);
return ({code: emitted_2028.code, map: emitted_2028.map, ns: env_2024.ns, outputFile: output_file_2018});
})();
})();
})();
} catch (e_2026) {
if (e_2026 instanceof Error) {
const error_2029 = e_2026;
return (() => {
restore_env_991(env_2024, snap_2025);
return (() => { throw error_2029; })();
})();
}
throw e_2026;
}
})();
}
}
}
});
transpile_1085;
compile_file_1086 = (function compile_file_2030() {
if (arguments.length < 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "compile-file");
let input_file_2031 = arguments[0];
let output_file_2032 = arguments[1];
let args_2033 = $$RT.seq(Array.prototype.slice.call(arguments, 2));
while (true) {
{
const options_2035 = (() => {
const or__208_2034 = $$RT.first(args_2033);
return ($$RT.truthy(or__208_2034) ? (or__208_2034) : (({})));
})();
const source_2036 = node_fs_974.readFileSync(input_file_2031, "utf8");
const out_dir_2038 = (() => {
const or__209_2037 = opt_985(options_2035, $$RT.keyword("out-dir"), "outDir");
return ($$RT.truthy(or__209_2037) ? (or__209_2037) : (node_path_973.dirname(output_file_2032)));
})();
const sp_2039 = opt_985(options_2035, $$RT.keyword("source-paths"), "sourcePaths");
const result_2041 = transpile_1085(source_2036, ({file: input_file_2031, outputFile: output_file_2032, outDir: out_dir_2038, sourcePaths: (() => {
const or__210_2040 = sp_2039;
return ($$RT.truthy(or__210_2040) ? (or__210_2040) : ([process.cwd()]));
})()}));
node_fs_974.mkdirSync(node_path_973.dirname(output_file_2032), ({recursive: true}));
node_fs_974.writeFileSync(output_file_2032, result_2041.code);
($$RT.truthy(result_2041.map) ? (node_fs_974.writeFileSync($$RT.str(output_file_2032, ".map"), JSON.stringify(result_2041.map))) : (null));
return result_2041;
}
}
});
compile_file_1086;
export { create_env_989 as create_env, execute_1084 as execute, transpile_1085 as transpile, compile_file_1086 as compile_file };
//# sourceMappingURL=compiler.js.map
