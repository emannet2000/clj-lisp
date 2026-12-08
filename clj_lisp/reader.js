import * as $$RT from "../src/runtime.js";
import * as clj_lisp_registry_723 from "./registry.js";
import * as clj_lisp_util_845 from "./util.js";
null;
var eof_557 = Symbol.for("clj-lisp.eof");
eof_557;
var continue$_558 = Symbol("continue");
continue$_558;
var none_559 = Symbol("none");
none_559;
var auto_id_560 = $$RT.atom(0);
auto_id_560;
var macro_chars_561 = "\"';@^`~()[]{}\\%#";
macro_chars_561;
var simple_escapes_562 = $$RT.hashMap("n", "\n", "t", "\t", "r", "\r", "b", "\b", "f", "\f", "\\", "\\", "\"", "\"");
simple_escapes_562;
var named_chars_563 = $$RT.hashMap("newline", "\n", "space", " ", "tab", "\t", "return", "\r", "backspace", "\b", "formfeed", "\f");
named_chars_563;
var ratio_re_564 = new RegExp("^[-+]?[0-9]+\\/[0-9]+$", "");
ratio_re_564;
var hex_re_565 = new RegExp("^[-+]?0[xX][0-9a-fA-F]+$", "");
hex_re_565;
var decimal_re_566 = new RegExp("^[-+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:[eE][-+]?\\d+)?$", "");
decimal_re_566;
var number_re_567 = new RegExp("^[-+]?(?:\\d|\\.\\d)", "");
number_re_567;
var arg_re_568 = new RegExp("^%(?:(&)|([1-9][0-9]*))?$", "");
arg_re_568;
var unicode_char_re_569 = new RegExp("^u[0-9a-fA-F]{4}$", "");
unicode_char_re_569;
var next_auto_id_570 = null;
next_auto_id_570;
var fail_571 = null;
fail_571;
var whitespace_QMARK__572 = null;
whitespace_QMARK__572;
var digit_QMARK__573 = null;
digit_QMARK__573;
var macro_char_QMARK__574 = null;
macro_char_QMARK__574;
var terminating_macro_QMARK__575 = null;
terminating_macro_QMARK__575;
var peek_ch_576 = null;
peek_ch_576;
var read1_577 = null;
read1_577;
var unread_578 = null;
unread_578;
var read_token_579 = null;
read_token_579;
var skip_whitespace_580 = null;
skip_whitespace_580;
var skip_line_581 = null;
skip_line_581;
var match_number_582 = null;
match_number_582;
var looks_like_number_QMARK__583 = null;
looks_like_number_QMARK__583;
var check_name_584 = null;
check_name_584;
var symbol_token_585 = null;
symbol_token_585;
var keyword_token_586 = null;
keyword_token_586;
var interpret_token_587 = null;
interpret_token_587;
var fill_refers_588 = null;
fill_refers_588;
var default_resolver_589 = null;
default_resolver_589;
var make_reader_590 = null;
make_reader_590;
var read_delimited_591 = null;
read_delimited_591;
var read_list_592 = null;
read_list_592;
var finish_map_593 = null;
finish_map_593;
var read_string_literal_594 = null;
read_string_literal_594;
var read_char_literal_595 = null;
read_char_literal_595;
var read_regex_596 = null;
read_regex_596;
var read_set_597 = null;
read_set_597;
var garg_598 = null;
garg_598;
var read_arg_599 = null;
read_arg_599;
var read_anon_fn_600 = null;
read_anon_fn_600;
var read_symbolic_601 = null;
read_symbolic_601;
var read_cond_602 = null;
read_cond_602;
var qualify_map_key_603 = null;
qualify_map_key_603;
var read_namespaced_map_604 = null;
read_namespaced_map_604;
var read_meta_605 = null;
read_meta_605;
var read_unquote_606 = null;
read_unquote_606;
var call_like_QMARK__607 = null;
call_like_QMARK__607;
var named_call_QMARK__608 = null;
named_call_QMARK__608;
var unquote_QMARK__609 = null;
unquote_QMARK__609;
var unquote_splicing_QMARK__610 = null;
unquote_splicing_QMARK__610;
var core_name_QMARK__611 = null;
core_name_QMARK__611;
var expand_concat_612 = null;
expand_concat_612;
var resolve_quoted_symbol_613 = null;
resolve_quoted_symbol_613;
var sq_expand_list_614 = null;
sq_expand_list_614;
var with_quoted_meta_615 = null;
with_quoted_meta_615;
var syntax_quote_616 = null;
syntax_quote_616;
var read_syntax_quote_617 = null;
read_syntax_quote_617;
var read_dispatch_618 = null;
read_dispatch_618;
var read_macro_619 = null;
read_macro_619;
var read_620 = null;
read_620;
var read_number_621 = null;
read_number_621;
var read_form_622 = null;
read_form_622;
var read_all_623 = null;
read_all_623;
var read_string_624 = null;
read_string_624;
var read_one_625 = null;
read_one_625;
var form_complete_626 = null;
form_complete_626;
next_auto_id_570 = (function next_auto_id_627() {
if (arguments.length !== 0) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "next-auto-id");
while (true) {
return $$RT.swap(auto_id_560, $$RT.inc);
}
});
next_auto_id_570;
fail_571 = (function fail_628(r_629, message_630) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fail");
while (true) {
{
const file_632 = (() => {
const resolver_631 = r_629.resolver;
return ($$RT.truthy(resolver_631) ? (resolver_631.file) : (null));
})();
const error_633 = ($$RT.truthy(file_632) ? (new Error($$RT.str(file_632, ":", r_629.line, ":", r_629.col, ": ", message_630))) : (new Error($$RT.str(message_630, " (", r_629.line, ":", r_629.col, ")"))));
($$RT.truthy(file_632) ? ((error_633.located = true)) : (null));
throw error_633;
}
}
});
fail_571;
whitespace_QMARK__572 = (function whitespace_QMARK__634(ch_635) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "whitespace?");
while (true) {
{
const or__46_636 = $$RT.eq(ch_635, ",");
if ($$RT.truthy(or__46_636)) {
return or__46_636;
} else {
{
const or__47_637 = $$RT.eq(ch_635, " ");
if ($$RT.truthy(or__47_637)) {
return or__47_637;
} else {
{
const or__48_638 = $$RT.eq(ch_635, "\n");
if ($$RT.truthy(or__48_638)) {
return or__48_638;
} else {
{
const or__49_639 = $$RT.eq(ch_635, "\r");
if ($$RT.truthy(or__49_639)) {
return or__49_639;
} else {
{
const or__50_640 = $$RT.eq(ch_635, "\t");
if ($$RT.truthy(or__50_640)) {
return or__50_640;
} else {
return $$RT.eq(ch_635, "\f");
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
whitespace_QMARK__572;
digit_QMARK__573 = (function digit_QMARK__641(ch_642) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "digit?");
while (true) {
{
const and__51_643 = $$RT.isSome(ch_642);
if ($$RT.truthy(and__51_643)) {
{
const code_644 = ch_642.charCodeAt(0);
{
const and__52_645 = $$RT.gte(code_644, 48);
if ($$RT.truthy(and__52_645)) {
return $$RT.lte(code_644, 57);
} else {
return and__52_645;
}
}
}
} else {
return and__51_643;
}
}
}
});
digit_QMARK__573;
macro_char_QMARK__574 = (function macro_char_QMARK__646(ch_647) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "macro-char?");
while (true) {
{
const and__53_648 = $$RT.isSome(ch_647);
if ($$RT.truthy(and__53_648)) {
return macro_chars_561.includes(ch_647);
} else {
return and__53_648;
}
}
}
});
macro_char_QMARK__574;
terminating_macro_QMARK__575 = (function terminating_macro_QMARK__649(ch_650) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "terminating-macro?");
while (true) {
{
const and__54_651 = $$RT.notEq(ch_650, "#");
if ($$RT.truthy(and__54_651)) {
{
const and__55_652 = $$RT.notEq(ch_650, "'");
if ($$RT.truthy(and__55_652)) {
{
const and__56_653 = $$RT.notEq(ch_650, "%");
if ($$RT.truthy(and__56_653)) {
return macro_char_QMARK__574(ch_650);
} else {
return and__56_653;
}
}
} else {
return and__55_652;
}
}
} else {
return and__54_651;
}
}
}
});
terminating_macro_QMARK__575;
peek_ch_576 = (function peek_ch_654(r_655) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "peek-ch");
while (true) {
if ($$RT.truthy($$RT.lt(r_655.i, (r_655.s).length))) {
return $$RT.aget(r_655.s, r_655.i);
} else {
return null;
}
}
});
peek_ch_576;
read1_577 = (function read1_656(r_657) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "read1");
while (true) {
if ($$RT.truthy($$RT.gte(r_657.i, (r_657.s).length))) {
return null;
} else {
{
const ch_658 = $$RT.aget(r_657.s, r_657.i);
(r_657.i = $$RT.inc(r_657.i));
(r_657.prevLine = r_657.line);
(r_657.prevCol = r_657.col);
($$RT.truthy($$RT.eq(ch_658, "\n")) ? ((() => {
(r_657.line = $$RT.inc(r_657.line));
return (r_657.col = 1);
})()) : ((r_657.col = $$RT.inc(r_657.col))));
return ch_658;
}
}
}
});
read1_577;
unread_578 = (function unread_659(r_660) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "unread");
while (true) {
if ($$RT.truthy($$RT.isPos(r_660.i))) {
(r_660.i = $$RT.dec(r_660.i));
(r_660.line = r_660.prevLine);
return (r_660.col = r_660.prevCol);
} else {
return null;
}
}
});
unread_578;
read_token_579 = (function read_token_661(r_662, init_663) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "read-token");
while (true) {
return (() => {
let token_664 = init_663;
while (true) {
{
const ch_665 = peek_ch_576(r_662);
if ($$RT.truthy((() => {
const or__57_666 = $$RT.isNil(ch_665);
return ($$RT.truthy(or__57_666) ? (or__57_666) : ((() => {
const or__58_667 = whitespace_QMARK__572(ch_665);
return ($$RT.truthy(or__58_667) ? (or__58_667) : (terminating_macro_QMARK__575(ch_665)));
})()));
})())) {
return token_664;
} else {
const recur_668 = $$RT.str(token_664, read1_577(r_662));
token_664 = recur_668;
continue;
}
}
}
})();
}
});
read_token_579;
skip_whitespace_580 = (function skip_whitespace_669(r_670) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "skip-whitespace");
while (true) {
return (() => {

while (true) {
{
const ch_671 = peek_ch_576(r_670);
if ($$RT.truthy((() => {
const and__59_672 = $$RT.isSome(ch_671);
return ($$RT.truthy(and__59_672) ? (whitespace_QMARK__572(ch_671)) : (and__59_672));
})())) {
read1_577(r_670);
continue;
} else {
return null;
}
}
}
})();
}
});
skip_whitespace_580;
skip_line_581 = (function skip_line_673(r_674) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "skip-line");
while (true) {
return (() => {

while (true) {
{
const ch_675 = read1_577(r_674);
if ($$RT.truthy((() => {
const and__60_676 = $$RT.isSome(ch_675);
return ($$RT.truthy(and__60_676) ? ($$RT.notEq(ch_675, "\n")) : (and__60_676));
})())) {
continue;
} else {
return null;
}
}
}
})();
}
});
skip_line_581;
match_number_582 = (function match_number_677(token_678, fail_fn_679) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "match-number");
while (true) {
if ($$RT.truthy(ratio_re_564.test(token_678))) {
return fail_fn_679($$RT.str("Ratios are not supported: ", token_678));
} else {
if ($$RT.truthy(hex_re_565.test(token_678))) {
{
const sign_680 = ($$RT.truthy(token_678.startsWith("-")) ? (-1) : (1));
const digits_681 = token_678.replace(new RegExp("^[-+]?0[xX]", ""), "");
return $$RT.mul(sign_680, Number.parseInt(digits_681, 16));
}
} else {
if ($$RT.truthy(decimal_re_566.test(token_678))) {
return Number(token_678);
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
return fail_fn_679($$RT.str("Invalid number: ", token_678));
} else {
return null;
}
}
}
}
}
});
match_number_582;
looks_like_number_QMARK__583 = (function looks_like_number_QMARK__682(token_683) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "looks-like-number?");
while (true) {
return number_re_567.test(token_683);
}
});
looks_like_number_QMARK__583;
check_name_584 = (function check_name_684(text_685, r_686) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "check-name");
while (true) {
($$RT.truthy((() => {
const or__61_687 = $$RT.isNil(text_685);
return ($$RT.truthy(or__61_687) ? (or__61_687) : ($$RT.eq(text_685, "")));
})()) ? (fail_571(r_686, "Invalid symbol")) : (null));
(() => {
const first_char_688 = $$RT.aget(Array.from(text_685), 0);
return (() => {
($$RT.truthy(digit_QMARK__573(first_char_688)) ? (fail_571(r_686, $$RT.str("Invalid symbol: ", text_685))) : (null));
return ($$RT.truthy((() => {
const or__62_689 = $$RT.eq(first_char_688, ":");
return ($$RT.truthy(or__62_689) ? (or__62_689) : (text_685.includes(":")));
})()) ? (fail_571(r_686, $$RT.str("Invalid symbol: ", text_685))) : (null));
})();
})();
return text_685;
}
});
check_name_584;
symbol_token_585 = (function symbol_token_690(r_691, token_692) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "symbol-token");
while (true) {
if ($$RT.truthy($$RT.eq(token_692, "/"))) {
return $$RT.symbol("/");
} else {
{
const slash_693 = token_692.indexOf("/");
if ($$RT.truthy($$RT.isNeg(slash_693))) {
return $$RT.symbol(check_name_584(token_692, r_691));
} else {
($$RT.truthy((() => {
const or__63_694 = $$RT.isZero(slash_693);
return ($$RT.truthy(or__63_694) ? (or__63_694) : ($$RT.notEq(slash_693, token_692.lastIndexOf("/"))));
})()) ? (fail_571(r_691, $$RT.str("Invalid symbol: ", token_692))) : (null));
{
const ns_part_695 = token_692.slice(0, slash_693);
const sym_name_696 = token_692.slice($$RT.inc(slash_693));
($$RT.truthy($$RT.eq(sym_name_696, "")) ? (fail_571(r_691, $$RT.str("Invalid symbol: ", token_692))) : (null));
return $$RT.symbol(check_name_584(ns_part_695, r_691), ($$RT.truthy($$RT.eq(sym_name_696, "/")) ? (sym_name_696) : (check_name_584(sym_name_696, r_691))));
}
}
}
}
}
});
symbol_token_585;
keyword_token_586 = (function keyword_token_697(r_698, token_699) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "keyword-token");
while (true) {
if ($$RT.truthy((() => {
const or__64_700 = $$RT.eq(token_699, ":");
return ($$RT.truthy(or__64_700) ? (or__64_700) : ($$RT.eq(token_699, "::")));
})())) {
return fail_571(r_698, $$RT.str("Invalid keyword: ", token_699));
} else {
if ($$RT.truthy(token_699.startsWith("::"))) {
{
const body_701 = token_699.slice(2);
const slash_702 = body_701.indexOf("/");
const resolver_703 = r_698.resolver;
if ($$RT.truthy($$RT.isNeg(slash_702))) {
return $$RT.keyword((() => {
const or__65_704 = resolver_703.ns;
return ($$RT.truthy(or__65_704) ? (or__65_704) : ("user"));
})(), check_name_584(body_701, r_698));
} else {
{
const alias_705 = body_701.slice(0, slash_702);
const sym_name_706 = body_701.slice($$RT.inc(slash_702));
const resolved_707 = (resolver_703.aliases).get(alias_705);
($$RT.truthy(resolved_707) ? (null) : (fail_571(r_698, $$RT.str("Unknown auto-resolved namespace alias: ", alias_705))));
return $$RT.keyword(resolved_707, check_name_584(sym_name_706, r_698));
}
}
}
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
{
const sym_708 = symbol_token_585(r_698, token_699.slice(1));
return $$RT.keyword($$RT.namespace_(sym_708), $$RT.name_(sym_708));
}
} else {
return null;
}
}
}
}
});
keyword_token_586;
interpret_token_587 = (function interpret_token_709(r_710, token_711) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "interpret-token");
while (true) {
if ($$RT.truthy($$RT.eq(token_711, "nil"))) {
return null;
} else {
if ($$RT.truthy($$RT.eq(token_711, "true"))) {
return true;
} else {
if ($$RT.truthy($$RT.eq(token_711, "false"))) {
return false;
} else {
if ($$RT.truthy(token_711.startsWith(":"))) {
return keyword_token_586(r_710, token_711);
} else {
if ($$RT.truthy(looks_like_number_QMARK__583(token_711))) {
return match_number_582(token_711, (function fn_712(message_713) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn");
while (true) {
return fail_571(r_710, message_713);
}
}));
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
return symbol_token_585(r_710, token_711);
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
interpret_token_587;
fill_refers_588 = (function fill_refers_714(refers_715, names_716, ns_name_717) {
if (arguments.length !== 3) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fill-refers");
while (true) {
(() => {
let s_718 = $$RT.seq(names_716);
while (true) {
if ($$RT.truthy(s_718)) {
{
const sym_name_719 = $$RT.first(s_718);
refers_715.set(sym_name_719, ({ns: ns_name_717, name: sym_name_719}));
const recur_720 = $$RT.next(s_718);
s_718 = recur_720;
continue;
}
} else {
return null;
}
}
})();
return refers_715;
}
});
fill_refers_588;
default_resolver_589 = (function default_resolver_721() {
if (arguments.length === 0) {
if (arguments.length !== 0) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "default-resolver");
while (true) {
return default_resolver_721("user");
}
}
if (arguments.length === 1) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "default-resolver");
let ns_name_722 = arguments[0];
while (true) {
{
const refers_724 = fill_refers_588(new Map(), $$RT.keys(clj_lisp_registry_723.core_fns), "cljs.core");
fill_refers_588(refers_724, clj_lisp_registry_723.core_macros, "cljs.core");
return ({ns: ns_name_722, aliases: new Map(), refers: refers_724});
}
}
}
throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "default-resolver");
});
default_resolver_589;
make_reader_590 = (function make_reader_725(source_726, resolver_727) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "make-reader");
while (true) {
return ({s: $$RT.str(source_726), i: 0, line: 1, col: 1, prevLine: 1, prevCol: 1, resolver: (() => {
const or__66_728 = resolver_727;
return ($$RT.truthy(or__66_728) ? (or__66_728) : (default_resolver_589()));
})(), argEnv: null, gensymEnv: null});
}
});
make_reader_590;
read_delimited_591 = (function read_delimited_729(r_730, end_731) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "read-delimited");
while (true) {
{
const start_line_732 = r_730.line;
const forms_733 = new Array();
return (() => {

while (true) {
skip_whitespace_580(r_730);
($$RT.truthy($$RT.isNil(peek_ch_576(r_730))) ? (fail_571(r_730, $$RT.str("EOF while reading, starting at line ", start_line_732))) : (null));
if ($$RT.truthy($$RT.eq(peek_ch_576(r_730), end_731))) {
read1_577(r_730);
return forms_733;
} else {
forms_733.push(read_form_622(r_730));
continue;
}
}
})();
}
}
});
read_delimited_591;
read_list_592 = (function read_list_734(r_735) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "read-list");
while (true) {
{
const line_736 = r_735.line;
const column_737 = $$RT.dec(r_735.col);
const forms_738 = read_delimited_591(r_735, ")");
if ($$RT.truthy($$RT.isZero($$RT.alength(forms_738)))) {
return $$RT.list();
} else {
return $$RT.withMeta($$RT.apply($$RT.list, $$RT.seq(forms_738)), $$RT.hashMap($$RT.keyword("line"), line_736, $$RT.keyword("column"), column_737));
}
}
}
});
read_list_592;
finish_map_593 = (function finish_map_739(r_740, forms_741) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "finish-map");
while (true) {
($$RT.truthy($$RT.isOdd($$RT.alength(forms_741))) ? (fail_571(r_740, "Map literal must contain an even number of forms")) : (null));
return $$RT.apply($$RT.hashMap, $$RT.seq(forms_741));
}
});
finish_map_593;
read_string_literal_594 = (function read_string_literal_742(r_743) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "read-string-literal");
while (true) {
return (() => {
let out_744 = "";
while (true) {
{
const ch_745 = read1_577(r_743);
($$RT.truthy($$RT.isNil(ch_745)) ? (fail_571(r_743, "EOF while reading string")) : (null));
if ($$RT.truthy($$RT.eq(ch_745, "\""))) {
return out_744;
} else {
if ($$RT.truthy($$RT.notEq(ch_745, "\\"))) {
const recur_746 = $$RT.str(out_744, ch_745);
out_744 = recur_746;
continue;
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
{
const esc_747 = read1_577(r_743);
($$RT.truthy($$RT.isNil(esc_747)) ? (fail_571(r_743, "EOF while reading string escape")) : (null));
{
const simple_748 = $$RT.get(simple_escapes_562, esc_747);
if ($$RT.truthy($$RT.isSome(simple_748))) {
const recur_749 = $$RT.str(out_744, simple_748);
out_744 = recur_749;
continue;
} else {
if ($$RT.truthy($$RT.eq(esc_747, "u"))) {
{
const hex_755 = (() => {
let i_750 = 0;
let acc_751 = "";
while (true) {
if ($$RT.truthy($$RT.lt(i_750, 4))) {
{
const hex_ch_752 = read1_577(r_743);
($$RT.truthy($$RT.isNil(hex_ch_752)) ? (fail_571(r_743, "EOF in unicode escape")) : (null));
const recur_753 = $$RT.inc(i_750);
const recur_754 = $$RT.str(acc_751, hex_ch_752);
i_750 = recur_753;
acc_751 = recur_754;
continue;
}
} else {
return acc_751;
}
}
})();
const code_756 = Number.parseInt(hex_755, 16);
($$RT.truthy(Number.isNaN(code_756)) ? (fail_571(r_743, $$RT.str("Invalid unicode escape: \\u", hex_755))) : (null));
const recur_757 = $$RT.str(out_744, String.fromCharCode(code_756));
out_744 = recur_757;
continue;
}
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
const recur_758 = $$RT.str(out_744, esc_747);
out_744 = recur_758;
continue;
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
}
}
}
})();
}
});
read_string_literal_594;
read_char_literal_595 = (function read_char_literal_759(r_760) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "read-char-literal");
while (true) {
{
const ch_761 = read1_577(r_760);
($$RT.truthy($$RT.isNil(ch_761)) ? (fail_571(r_760, "EOF while reading character")) : (null));
{
const token_762 = read_token_579(r_760, ch_761);
const named_763 = $$RT.get(named_chars_563, token_762);
if ($$RT.truthy($$RT.eq(token_762.length, 1))) {
return $$RT.char(token_762);
} else {
if ($$RT.truthy($$RT.isSome(named_763))) {
return $$RT.char(named_763);
} else {
if ($$RT.truthy(unicode_char_re_569.test(token_762))) {
return $$RT.char(String.fromCharCode(Number.parseInt(token_762.slice(1), 16)));
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
return fail_571(r_760, $$RT.str("Unsupported character: \\", token_762));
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
read_char_literal_595;
read_regex_596 = (function read_regex_764(r_765) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "read-regex");
while (true) {
{
const pattern_771 = (() => {
let out_766 = "";
while (true) {
{
const ch_767 = read1_577(r_765);
($$RT.truthy($$RT.isNil(ch_767)) ? (fail_571(r_765, "EOF while reading regex")) : (null));
if ($$RT.truthy($$RT.eq(ch_767, "\""))) {
return out_766;
} else {
if ($$RT.truthy($$RT.eq(ch_767, "\\"))) {
{
const esc_768 = read1_577(r_765);
($$RT.truthy($$RT.isNil(esc_768)) ? (fail_571(r_765, "EOF while reading regex")) : (null));
const recur_769 = $$RT.str(out_766, "\\", esc_768);
out_766 = recur_769;
continue;
}
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
const recur_770 = $$RT.str(out_766, ch_767);
out_766 = recur_770;
continue;
} else {
return null;
}
}
}
}
}
})();
return (() => {
try {
return new RegExp(pattern_771);
} catch (e_772) {
if (e_772 instanceof Error) {
const error_773 = e_772;
return fail_571(r_765, $$RT.str("Invalid regex: ", error_773.message));
}
throw e_772;
}
})();
}
}
});
read_regex_596;
read_set_597 = (function read_set_774(r_775) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "read-set");
while (true) {
{
const forms_776 = read_delimited_591(r_775, "}");
return (() => {
let i_777 = 0;
let coll_778 = $$RT.hashSet();
while (true) {
if ($$RT.truthy($$RT.gte(i_777, $$RT.alength(forms_776)))) {
return coll_778;
} else {
{
const form_779 = $$RT.aget(forms_776, i_777);
($$RT.truthy($$RT.contains(coll_778, form_779)) ? (fail_571(r_775, $$RT.str("Duplicate key in set: ", $$RT.prStr(form_779)))) : (null));
const recur_780 = $$RT.inc(i_777);
const recur_781 = $$RT.conj(coll_778, form_779);
i_777 = recur_780;
coll_778 = recur_781;
continue;
}
}
}
})();
}
}
});
read_set_597;
garg_598 = (function garg_782(n_783) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "garg");
while (true) {
return $$RT.symbol($$RT.str(($$RT.truthy($$RT.eq(n_783, -1)) ? ("rest") : ($$RT.str("p", n_783))), "__", next_auto_id_570(), "#"));
}
});
garg_598;
read_arg_599 = (function read_arg_784(r_785) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "read-arg");
while (true) {
{
const token_786 = read_token_579(r_785, "%");
if ($$RT.truthy(r_785.argEnv)) {
{
const matched_787 = arg_re_568.exec(token_786);
($$RT.truthy($$RT.isNil(matched_787)) ? (fail_571(r_785, "arg literal must be %, %& or %integer")) : (null));
{
const n_788 = ($$RT.truthy($$RT.isSome($$RT.aget(matched_787, 1))) ? (-1) : (($$RT.truthy($$RT.isSome($$RT.aget(matched_787, 2))) ? (Number($$RT.aget(matched_787, 2))) : (($$RT.truthy($$RT.keyword("else")) ? (1) : (null))))));
const env_789 = r_785.argEnv;
($$RT.truthy(env_789.has(n_788)) ? (null) : ((() => {
const prefix_790 = ($$RT.truthy($$RT.eq(n_788, -1)) ? ("rest") : ($$RT.str("p", n_788)));
return env_789.set(n_788, $$RT.symbol($$RT.str(prefix_790, "__", next_auto_id_570(), "#")));
})()));
return env_789.get(n_788);
}
}
} else {
return interpret_token_587(r_785, token_786);
}
}
}
});
read_arg_599;
read_anon_fn_600 = (function read_anon_fn_791(r_792) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "read-anon-fn");
while (true) {
($$RT.truthy(r_792.argEnv) ? (fail_571(r_792, "Nested #()s are not allowed")) : (null));
unread_578(r_792);
(r_792.argEnv = new Map());
return (() => {
try {
return (() => {
const form_794 = read_form_622(r_792);
const high_795 = $$RT.atom(0);
const rest_sym_796 = $$RT.atom(null);
return (() => {
(r_792.argEnv).forEach((function fn_797(value_798, key_799) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn");
while (true) {
if ($$RT.truthy($$RT.eq(key_799, -1))) {
return $$RT.reset(rest_sym_796, value_798);
} else {
return $$RT.swap(high_795, Math.max, key_799);
}
}
}));
return (() => {
const params_800 = new Array();
return (() => {
(() => {
let i_801 = 1;
while (true) {
if ($$RT.truthy($$RT.lte(i_801, $$RT.deref(high_795)))) {
params_800.push((() => {
const or__67_802 = (r_792.argEnv).get(i_801);
return ($$RT.truthy(or__67_802) ? (or__67_802) : (garg_598(i_801)));
})());
const recur_803 = $$RT.inc(i_801);
i_801 = recur_803;
continue;
} else {
return null;
}
}
})();
($$RT.truthy($$RT.deref(rest_sym_796)) ? ((() => {
params_800.push($$RT.symbol("&"));
return params_800.push($$RT.deref(rest_sym_796));
})()) : (null));
return $$RT.list($$RT.symbol("fn*"), $$RT.apply($$RT.vector, $$RT.seq(params_800)), form_794);
})();
})();
})();
})();
} finally {
(r_792.argEnv = null);
}
})();
}
});
read_anon_fn_600;
read_symbolic_601 = (function read_symbolic_804(r_805) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "read-symbolic");
while (true) {
{
const form_806 = read_form_622(r_805);
if ($$RT.truthy((() => {
const and__68_807 = $$RT.isSymbol(form_806);
return ($$RT.truthy(and__68_807) ? ((() => {
const and__69_808 = $$RT.isNil($$RT.namespace_(form_806));
return ($$RT.truthy(and__69_808) ? ($$RT.eq($$RT.name_(form_806), "Inf")) : (and__69_808));
})()) : (and__68_807));
})())) {
return Infinity;
} else {
if ($$RT.truthy((() => {
const and__70_809 = $$RT.isSymbol(form_806);
return ($$RT.truthy(and__70_809) ? ((() => {
const and__71_810 = $$RT.isNil($$RT.namespace_(form_806));
return ($$RT.truthy(and__71_810) ? ($$RT.eq($$RT.name_(form_806), "-Inf")) : (and__71_810));
})()) : (and__70_809));
})())) {
return Number.NEGATIVE_INFINITY;
} else {
if ($$RT.truthy((() => {
const and__72_811 = $$RT.isSymbol(form_806);
return ($$RT.truthy(and__72_811) ? ((() => {
const and__73_812 = $$RT.isNil($$RT.namespace_(form_806));
return ($$RT.truthy(and__73_812) ? ($$RT.eq($$RT.name_(form_806), "NaN")) : (and__73_812));
})()) : (and__72_811));
})())) {
return NaN;
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
return fail_571(r_805, $$RT.str("Unknown symbolic value: ##", $$RT.prStr(form_806)));
} else {
return null;
}
}
}
}
}
}
});
read_symbolic_601;
read_cond_602 = (function read_cond_813(r_814) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "read-cond");
while (true) {
{
const splicing_815 = ($$RT.truthy($$RT.eq(peek_ch_576(r_814), "@")) ? ((() => {
read1_577(r_814);
return true;
})()) : (null));
skip_whitespace_580(r_814);
($$RT.truthy($$RT.notEq(peek_ch_576(r_814), "(")) ? (fail_571(r_814, "Reader conditional body must be a list")) : (null));
read1_577(r_814);
{
const forms_816 = read_delimited_591(r_814, ")");
($$RT.truthy($$RT.isOdd($$RT.alength(forms_816))) ? (fail_571(r_814, "Reader conditional requires feature/form pairs")) : (null));
return (() => {
let i_817 = 0;
while (true) {
if ($$RT.truthy($$RT.gte(i_817, $$RT.alength(forms_816)))) {
return continue$_558;
} else {
{
const feature_818 = $$RT.aget(forms_816, i_817);
($$RT.truthy($$RT.isKeyword(feature_818)) ? (null) : (fail_571(r_814, "Reader conditional feature must be a keyword")));
if ($$RT.truthy((() => {
const and__74_819 = $$RT.isNil($$RT.namespace_(feature_818));
return ($$RT.truthy(and__74_819) ? ((() => {
const or__75_820 = $$RT.eq($$RT.name_(feature_818), "cljs");
return ($$RT.truthy(or__75_820) ? (or__75_820) : ($$RT.eq($$RT.name_(feature_818), "default")));
})()) : (and__74_819));
})())) {
($$RT.truthy(splicing_815) ? (fail_571(r_814, "Splicing reader conditionals are not supported")) : (null));
return $$RT.aget(forms_816, $$RT.inc(i_817));
} else {
const recur_821 = $$RT.add(i_817, 2);
i_817 = recur_821;
continue;
}
}
}
}
})();
}
}
}
});
read_cond_602;
qualify_map_key_603 = (function qualify_map_key_822(k_823, ns_name_824) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "qualify-map-key");
while (true) {
if ($$RT.truthy($$RT.isKeyword(k_823))) {
if ($$RT.truthy($$RT.isNil($$RT.namespace_(k_823)))) {
return $$RT.keyword(ns_name_824, $$RT.name_(k_823));
} else {
if ($$RT.truthy($$RT.eq($$RT.namespace_(k_823), "_"))) {
return $$RT.keyword($$RT.name_(k_823));
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
return k_823;
} else {
return null;
}
}
}
} else {
if ($$RT.truthy($$RT.isSymbol(k_823))) {
if ($$RT.truthy($$RT.isNil($$RT.namespace_(k_823)))) {
return $$RT.symbol(ns_name_824, $$RT.name_(k_823));
} else {
if ($$RT.truthy($$RT.eq($$RT.namespace_(k_823), "_"))) {
return $$RT.symbol($$RT.name_(k_823));
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
return k_823;
} else {
return null;
}
}
}
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
return k_823;
} else {
return null;
}
}
}
}
});
qualify_map_key_603;
read_namespaced_map_604 = (function read_namespaced_map_825(r_826) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "read-namespaced-map");
while (true) {
{
const resolver_827 = r_826.resolver;
const ns_name_834 = ($$RT.truthy($$RT.eq(peek_ch_576(r_826), ":")) ? ((() => {
read1_577(r_826);
return ($$RT.truthy($$RT.eq(peek_ch_576(r_826), "{")) ? ((() => {
const or__76_828 = resolver_827.ns;
return ($$RT.truthy(or__76_828) ? (or__76_828) : ("user"));
})()) : ((() => {
const alias_829 = read_form_622(r_826);
return (() => {
($$RT.truthy((() => {
const and__77_830 = $$RT.isSymbol(alias_829);
return ($$RT.truthy(and__77_830) ? ($$RT.isNil($$RT.namespace_(alias_829))) : (and__77_830));
})()) ? (null) : (fail_571(r_826, "Invalid namespace alias in namespaced map")));
return (() => {
const resolved_831 = (resolver_827.aliases).get($$RT.name_(alias_829));
return (() => {
($$RT.truthy(resolved_831) ? (null) : (fail_571(r_826, $$RT.str("Unknown auto-resolved namespace alias: ", $$RT.name_(alias_829)))));
return resolved_831;
})();
})();
})();
})()));
})()) : ((() => {
const sym_form_832 = read_form_622(r_826);
return (() => {
($$RT.truthy((() => {
const and__78_833 = $$RT.isSymbol(sym_form_832);
return ($$RT.truthy(and__78_833) ? ($$RT.isNil($$RT.namespace_(sym_form_832))) : (and__78_833));
})()) ? (null) : (fail_571(r_826, "Namespaced map must specify a namespace")));
return $$RT.name_(sym_form_832);
})();
})()));
skip_whitespace_580(r_826);
($$RT.truthy($$RT.notEq(peek_ch_576(r_826), "{")) ? (fail_571(r_826, "Namespaced map literal must be a map")) : (null));
read1_577(r_826);
{
const forms_835 = read_delimited_591(r_826, "}");
($$RT.truthy($$RT.isOdd($$RT.alength(forms_835))) ? (fail_571(r_826, "Namespaced map literal must contain an even number of forms")) : (null));
{
const pairs_836 = new Array();
(() => {
let i_837 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_837, $$RT.alength(forms_835)))) {
pairs_836.push(qualify_map_key_603($$RT.aget(forms_835, i_837), ns_name_834));
pairs_836.push($$RT.aget(forms_835, $$RT.inc(i_837)));
const recur_838 = $$RT.add(i_837, 2);
i_837 = recur_838;
continue;
} else {
return null;
}
}
})();
return $$RT.apply($$RT.hashMap, $$RT.seq(pairs_836));
}
}
}
}
});
read_namespaced_map_604;
read_meta_605 = (function read_meta_839(r_840) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "read-meta");
while (true) {
{
const meta_form_841 = read_form_622(r_840);
const meta_map_843 = ($$RT.truthy((() => {
const or__79_842 = $$RT.isSymbol(meta_form_841);
return ($$RT.truthy(or__79_842) ? (or__79_842) : ($$RT.isString(meta_form_841)));
})()) ? ($$RT.hashMap($$RT.keyword("tag"), meta_form_841)) : (($$RT.truthy($$RT.isKeyword(meta_form_841)) ? ($$RT.hashMap(meta_form_841, true)) : (($$RT.truthy($$RT.isMap(meta_form_841)) ? (meta_form_841) : (($$RT.truthy($$RT.keyword("else")) ? (fail_571(r_840, "Metadata must be a symbol, keyword, string, or map")) : (null))))))));
const form_844 = read_form_622(r_840);
($$RT.truthy(clj_lisp_util_845.can_meta_QMARK_(form_844)) ? (null) : (fail_571(r_840, "Metadata can only be applied to collections and symbols")));
{
const existing_846 = $$RT.meta(form_844);
const merged_852 = ($$RT.truthy($$RT.isMap(existing_846)) ? ((() => {
let s_847 = $$RT.seq(meta_map_843);
let acc_848 = existing_846;
while (true) {
if ($$RT.truthy(s_847)) {
{
const entry_849 = $$RT.first(s_847);
const recur_850 = $$RT.next(s_847);
const recur_851 = $$RT.assoc(acc_848, $$RT.first(entry_849), $$RT.second(entry_849));
s_847 = recur_850;
acc_848 = recur_851;
continue;
}
} else {
return acc_848;
}
}
})()) : (meta_map_843));
return $$RT.withMeta(form_844, merged_852);
}
}
}
});
read_meta_605;
read_unquote_606 = (function read_unquote_853(r_854) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "read-unquote");
while (true) {
if ($$RT.truthy($$RT.eq(peek_ch_576(r_854), "@"))) {
read1_577(r_854);
return $$RT.list($$RT.symbol("cljs.core", "unquote-splicing"), read_form_622(r_854));
} else {
return $$RT.list($$RT.symbol("cljs.core", "unquote"), read_form_622(r_854));
}
}
});
read_unquote_606;
call_like_QMARK__607 = (function call_like_QMARK__855(form_856) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "call-like?");
while (true) {
{
const or__80_857 = $$RT.isList(form_856);
if ($$RT.truthy(or__80_857)) {
return or__80_857;
} else {
return $$RT.eq(clj_lisp_util_845.js_class(form_856), "Cons");
}
}
}
});
call_like_QMARK__607;
named_call_QMARK__608 = (function named_call_QMARK__858(form_859, sym_name_860) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "named-call?");
while (true) {
{
const and__81_861 = call_like_QMARK__607(form_859);
if ($$RT.truthy(and__81_861)) {
{
const head_862 = $$RT.first(form_859);
{
const and__82_863 = $$RT.isSymbol(head_862);
if ($$RT.truthy(and__82_863)) {
{
const and__83_864 = $$RT.eq($$RT.namespace_(head_862), "cljs.core");
if ($$RT.truthy(and__83_864)) {
return $$RT.eq($$RT.name_(head_862), sym_name_860);
} else {
return and__83_864;
}
}
} else {
return and__82_863;
}
}
}
} else {
return and__81_861;
}
}
}
});
named_call_QMARK__608;
unquote_QMARK__609 = (function unquote_QMARK__865(form_866) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "unquote?");
while (true) {
return named_call_QMARK__608(form_866, "unquote");
}
});
unquote_QMARK__609;
unquote_splicing_QMARK__610 = (function unquote_splicing_QMARK__867(form_868) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "unquote-splicing?");
while (true) {
return named_call_QMARK__608(form_868, "unquote-splicing");
}
});
unquote_splicing_QMARK__610;
core_name_QMARK__611 = (function core_name_QMARK__869(sym_name_870) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "core-name?");
while (true) {
{
const or__84_871 = $$RT.contains(clj_lisp_registry_723.core_fns, sym_name_870);
if ($$RT.truthy(or__84_871)) {
return or__84_871;
} else {
return $$RT.contains(clj_lisp_registry_723.core_macros, sym_name_870);
}
}
}
});
core_name_QMARK__611;
expand_concat_612 = (function expand_concat_872(parts_873) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "expand-concat");
while (true) {
return $$RT.cons($$RT.symbol("cljs.core", "concat"), parts_873);
}
});
expand_concat_612;
resolve_quoted_symbol_613 = (function resolve_quoted_symbol_874(r_875, sym_876) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "resolve-quoted-symbol");
while (true) {
if ($$RT.truthy((() => {
const and__85_877 = $$RT.isNil($$RT.namespace_(sym_876));
return ($$RT.truthy(and__85_877) ? (($$RT.name_(sym_876)).endsWith("#")) : (and__85_877));
})())) {
($$RT.truthy(r_875.gensymEnv) ? (null) : (fail_571(r_875, "Gensym literal not in syntax-quote")));
{
const existing_878 = (r_875.gensymEnv).get($$RT.name_(sym_876));
{
const or__86_879 = existing_878;
if ($$RT.truthy(or__86_879)) {
return or__86_879;
} else {
{
const generated_880 = $$RT.symbol($$RT.str(($$RT.name_(sym_876)).slice(0, $$RT.dec(($$RT.name_(sym_876)).length)), "__", next_auto_id_570(), "__auto__"));
(r_875.gensymEnv).set($$RT.name_(sym_876), generated_880);
return generated_880;
}
}
}
}
} else {
if ($$RT.truthy((() => {
const and__87_881 = $$RT.isNil($$RT.namespace_(sym_876));
return ($$RT.truthy(and__87_881) ? ((() => {
const or__88_882 = ($$RT.name_(sym_876)).endsWith(".");
return ($$RT.truthy(or__88_882) ? (or__88_882) : (($$RT.name_(sym_876)).startsWith(".")));
})()) : (and__87_881));
})())) {
return sym_876;
} else {
if ($$RT.truthy($$RT.namespace_(sym_876))) {
{
const aliased_883 = ((r_875.resolver).aliases).get($$RT.namespace_(sym_876));
if ($$RT.truthy(aliased_883)) {
return $$RT.symbol(aliased_883, $$RT.name_(sym_876));
} else {
return sym_876;
}
}
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
{
const referred_885 = (() => {
const refers_884 = (r_875.resolver).refers;
return ($$RT.truthy(refers_884) ? (refers_884.get($$RT.name_(sym_876))) : (null));
})();
if ($$RT.truthy(referred_885)) {
return $$RT.symbol(referred_885.ns, referred_885.name);
} else {
if ($$RT.truthy(core_name_QMARK__611($$RT.name_(sym_876)))) {
return $$RT.symbol("cljs.core", $$RT.name_(sym_876));
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
return $$RT.symbol((() => {
const or__89_886 = (r_875.resolver).ns;
return ($$RT.truthy(or__89_886) ? (or__89_886) : ("user"));
})(), $$RT.name_(sym_876));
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
});
resolve_quoted_symbol_613;
sq_expand_list_614 = (function sq_expand_list_887(r_888, items_889) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "sq-expand-list");
while (true) {
{
const parts_890 = new Array();
(() => {
let i_891 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_891, $$RT.alength(items_889)))) {
{
const item_892 = $$RT.aget(items_889, i_891);
parts_890.push(($$RT.truthy(unquote_QMARK__609(item_892)) ? ($$RT.list($$RT.symbol("cljs.core", "list"), $$RT.second(item_892))) : (($$RT.truthy(unquote_splicing_QMARK__610(item_892)) ? ($$RT.second(item_892)) : (($$RT.truthy($$RT.keyword("else")) ? ($$RT.list($$RT.symbol("cljs.core", "list"), syntax_quote_616(r_888, item_892))) : (null)))))));
const recur_893 = $$RT.inc(i_891);
i_891 = recur_893;
continue;
}
} else {
return null;
}
}
})();
return $$RT.apply($$RT.list, $$RT.seq(parts_890));
}
}
});
sq_expand_list_614;
with_quoted_meta_615 = (function with_quoted_meta_894(r_895, form_896, ret_897) {
if (arguments.length !== 3) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "with-quoted-meta");
while (true) {
{
const form_meta_898 = $$RT.meta(form_896);
if ($$RT.truthy((() => {
const and__90_899 = $$RT.isMap(form_meta_898);
return ($$RT.truthy(and__90_899) ? ($$RT.isPos($$RT.count(form_meta_898))) : (and__90_899));
})())) {
{
const kept_900 = $$RT.dissoc(form_meta_898, $$RT.keyword("line"), $$RT.keyword("column"));
if ($$RT.truthy($$RT.isPos($$RT.count(kept_900)))) {
return $$RT.list($$RT.symbol("cljs.core", "with-meta"), ret_897, syntax_quote_616(r_895, kept_900));
} else {
return ret_897;
}
}
} else {
return ret_897;
}
}
}
});
with_quoted_meta_615;
syntax_quote_616 = (function syntax_quote_901(r_902, form_903) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "syntax-quote");
while (true) {
{
const ret_915 = ($$RT.truthy((() => {
const and__91_904 = $$RT.isSymbol(form_903);
return ($$RT.truthy(and__91_904) ? ((() => {
const and__92_905 = $$RT.isNil($$RT.namespace_(form_903));
return ($$RT.truthy(and__92_905) ? ($$RT.contains(clj_lisp_registry_723.specials, $$RT.name_(form_903))) : (and__92_905));
})()) : (and__91_904));
})()) ? ($$RT.list($$RT.symbol("quote"), form_903)) : (($$RT.truthy($$RT.isSymbol(form_903)) ? ($$RT.list($$RT.symbol("quote"), resolve_quoted_symbol_613(r_902, form_903))) : (($$RT.truthy(unquote_QMARK__609(form_903)) ? ($$RT.second(form_903)) : (($$RT.truthy(unquote_splicing_QMARK__610(form_903)) ? (fail_571(r_902, "unquote-splicing outside of a sequence")) : (($$RT.truthy($$RT.isMap(form_903)) ? ((() => {
const flat_906 = new Array();
return (() => {
(() => {
let s_907 = $$RT.seq(form_903);
while (true) {
if ($$RT.truthy(s_907)) {
{
const entry_908 = $$RT.first(s_907);
flat_906.push($$RT.first(entry_908));
flat_906.push($$RT.second(entry_908));
const recur_909 = $$RT.next(s_907);
s_907 = recur_909;
continue;
}
} else {
return null;
}
}
})();
return $$RT.list($$RT.symbol("cljs.core", "apply"), $$RT.symbol("cljs.core", "hash-map"), $$RT.list($$RT.symbol("cljs.core", "seq"), expand_concat_612(sq_expand_list_614(r_902, flat_906))));
})();
})()) : (($$RT.truthy(clj_lisp_util_845.js_lit_QMARK_(form_903)) ? (form_903) : (($$RT.truthy($$RT.isVector(form_903)) ? ($$RT.list($$RT.symbol("cljs.core", "apply"), $$RT.symbol("cljs.core", "vector"), $$RT.list($$RT.symbol("cljs.core", "seq"), expand_concat_612(sq_expand_list_614(r_902, clj_lisp_util_845.to_array(form_903)))))) : (($$RT.truthy($$RT.isSet(form_903)) ? ($$RT.list($$RT.symbol("cljs.core", "apply"), $$RT.symbol("cljs.core", "hash-set"), $$RT.list($$RT.symbol("cljs.core", "seq"), expand_concat_612(sq_expand_list_614(r_902, clj_lisp_util_845.to_array(form_903)))))) : (($$RT.truthy(call_like_QMARK__607(form_903)) ? (($$RT.truthy($$RT.isNil($$RT.seq(form_903))) ? ($$RT.list($$RT.symbol("cljs.core", "list"))) : ($$RT.list($$RT.symbol("cljs.core", "seq"), expand_concat_612(sq_expand_list_614(r_902, clj_lisp_util_845.to_array(form_903))))))) : (($$RT.truthy((() => {
const or__93_910 = $$RT.isKeyword(form_903);
return ($$RT.truthy(or__93_910) ? (or__93_910) : ((() => {
const or__94_911 = $$RT.isNumber(form_903);
return ($$RT.truthy(or__94_911) ? (or__94_911) : ((() => {
const or__95_912 = $$RT.isString(form_903);
return ($$RT.truthy(or__95_912) ? (or__95_912) : ($$RT.isChar(form_903)));
})()));
})()));
})()) ? (form_903) : (($$RT.truthy((() => {
const or__96_913 = $$RT.isNil(form_903);
return ($$RT.truthy(or__96_913) ? (or__96_913) : ((() => {
const or__97_914 = $$RT.isTrue(form_903);
return ($$RT.truthy(or__97_914) ? (or__97_914) : ($$RT.isFalse(form_903)));
})()));
})()) ? (form_903) : (($$RT.truthy($$RT.isRegexp(form_903)) ? (form_903) : (($$RT.truthy($$RT.keyword("else")) ? ($$RT.list($$RT.symbol("quote"), form_903)) : (null))))))))))))))))))))))))));
if ($$RT.truthy((() => {
const or__98_916 = unquote_QMARK__609(form_903);
return ($$RT.truthy(or__98_916) ? (or__98_916) : (unquote_splicing_QMARK__610(form_903)));
})())) {
return ret_915;
} else {
return with_quoted_meta_615(r_902, form_903, ret_915);
}
}
}
});
syntax_quote_616;
read_syntax_quote_617 = (function read_syntax_quote_917(r_918) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "read-syntax-quote");
while (true) {
{
const prev_919 = r_918.gensymEnv;
(r_918.gensymEnv = new Map());
return (() => {
try {
return syntax_quote_616(r_918, read_form_622(r_918));
} finally {
(r_918.gensymEnv = prev_919);
}
})();
}
}
});
read_syntax_quote_617;
read_dispatch_618 = (function read_dispatch_921(r_922) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "read-dispatch");
while (true) {
{
const ch_923 = read1_577(r_922);
($$RT.truthy($$RT.isNil(ch_923)) ? (fail_571(r_922, "EOF while reading dispatch")) : (null));
if ($$RT.truthy($$RT.eq(ch_923, "{"))) {
return read_set_597(r_922);
} else {
if ($$RT.truthy($$RT.eq(ch_923, "("))) {
return read_anon_fn_600(r_922);
} else {
if ($$RT.truthy($$RT.eq(ch_923, "\""))) {
return read_regex_596(r_922);
} else {
if ($$RT.truthy($$RT.eq(ch_923, "_"))) {
read_form_622(r_922);
return continue$_558;
} else {
if ($$RT.truthy($$RT.eq(ch_923, "'"))) {
return $$RT.list($$RT.symbol("var"), read_form_622(r_922));
} else {
if ($$RT.truthy($$RT.eq(ch_923, "!"))) {
skip_line_581(r_922);
return continue$_558;
} else {
if ($$RT.truthy($$RT.eq(ch_923, "^"))) {
return read_meta_605(r_922);
} else {
if ($$RT.truthy($$RT.eq(ch_923, "#"))) {
return read_symbolic_601(r_922);
} else {
if ($$RT.truthy($$RT.eq(ch_923, "?"))) {
return read_cond_602(r_922);
} else {
if ($$RT.truthy($$RT.eq(ch_923, ":"))) {
return read_namespaced_map_604(r_922);
} else {
if ($$RT.truthy($$RT.eq(ch_923, "<"))) {
return fail_571(r_922, "Unreadable form");
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
unread_578(r_922);
{
const tag_924 = read_form_622(r_922);
const form_925 = read_form_622(r_922);
if ($$RT.truthy((() => {
const and__99_926 = $$RT.isSymbol(tag_924);
return ($$RT.truthy(and__99_926) ? ((() => {
const and__100_927 = $$RT.isNil($$RT.namespace_(tag_924));
return ($$RT.truthy(and__100_927) ? ($$RT.eq($$RT.name_(tag_924), "js")) : (and__100_927));
})()) : (and__99_926));
})())) {
return $$RT.invoke(($$RT.runtimeNamespace()).jsLit, form_925);
} else {
return fail_571(r_922, $$RT.str("No reader function for tag ", $$RT.prStr(tag_924)));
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
}
}
}
}
}
}
}
});
read_dispatch_618;
read_macro_619 = (function read_macro_928(r_929, ch_930) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "read-macro");
while (true) {
if ($$RT.truthy($$RT.eq(ch_930, "\""))) {
return read_string_literal_594(r_929);
} else {
if ($$RT.truthy($$RT.eq(ch_930, ";"))) {
skip_line_581(r_929);
return continue$_558;
} else {
if ($$RT.truthy($$RT.eq(ch_930, "'"))) {
return $$RT.list($$RT.symbol("quote"), read_form_622(r_929));
} else {
if ($$RT.truthy($$RT.eq(ch_930, "@"))) {
return $$RT.list($$RT.symbol("deref"), read_form_622(r_929));
} else {
if ($$RT.truthy($$RT.eq(ch_930, "^"))) {
return read_meta_605(r_929);
} else {
if ($$RT.truthy($$RT.eq(ch_930, "`"))) {
return read_syntax_quote_617(r_929);
} else {
if ($$RT.truthy($$RT.eq(ch_930, "~"))) {
return read_unquote_606(r_929);
} else {
if ($$RT.truthy($$RT.eq(ch_930, "("))) {
return read_list_592(r_929);
} else {
if ($$RT.truthy($$RT.eq(ch_930, ")"))) {
return fail_571(r_929, "Unmatched delimiter: )");
} else {
if ($$RT.truthy($$RT.eq(ch_930, "["))) {
return $$RT.apply($$RT.vector, $$RT.seq(read_delimited_591(r_929, "]")));
} else {
if ($$RT.truthy($$RT.eq(ch_930, "]"))) {
return fail_571(r_929, "Unmatched delimiter: ]");
} else {
if ($$RT.truthy($$RT.eq(ch_930, "{"))) {
return finish_map_593(r_929, read_delimited_591(r_929, "}"));
} else {
if ($$RT.truthy($$RT.eq(ch_930, "}"))) {
return fail_571(r_929, "Unmatched delimiter: }");
} else {
if ($$RT.truthy($$RT.eq(ch_930, "\\"))) {
return read_char_literal_595(r_929);
} else {
if ($$RT.truthy($$RT.eq(ch_930, "%"))) {
return read_arg_599(r_929);
} else {
if ($$RT.truthy($$RT.eq(ch_930, "#"))) {
return read_dispatch_618(r_929);
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
return none_559;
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
read_macro_619;
read_620 = (function read_931(r_932) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "read");
while (true) {
return (() => {

while (true) {
{
const ch_933 = read1_577(r_932);
if ($$RT.truthy($$RT.isNil(ch_933))) {
return eof_557;
} else {
if ($$RT.truthy(whitespace_QMARK__572(ch_933))) {
continue;
} else {
if ($$RT.truthy(digit_QMARK__573(ch_933))) {
return read_number_621(r_932, ch_933);
} else {
if ($$RT.truthy((() => {
const and__101_935 = (() => {
const or__102_934 = $$RT.eq(ch_933, "+");
return ($$RT.truthy(or__102_934) ? (or__102_934) : ($$RT.eq(ch_933, "-")));
})();
return ($$RT.truthy(and__101_935) ? (digit_QMARK__573(peek_ch_576(r_932))) : (and__101_935));
})())) {
return read_number_621(r_932, ch_933);
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
{
const macro_936 = read_macro_619(r_932, ch_933);
if ($$RT.truthy($$RT.identical(macro_936, continue$_558))) {
continue;
} else {
if ($$RT.truthy($$RT.identical(macro_936, none_559))) {
return interpret_token_587(r_932, read_token_579(r_932, ch_933));
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
return macro_936;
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
}
})();
}
});
read_620;
read_number_621 = (function read_number_937(r_938, init_939) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "read-number");
while (true) {
return (() => {
let token_940 = init_939;
while (true) {
{
const ch_941 = peek_ch_576(r_938);
if ($$RT.truthy((() => {
const or__103_942 = $$RT.isNil(ch_941);
return ($$RT.truthy(or__103_942) ? (or__103_942) : ((() => {
const or__104_943 = whitespace_QMARK__572(ch_941);
return ($$RT.truthy(or__104_943) ? (or__104_943) : (macro_char_QMARK__574(ch_941)));
})()));
})())) {
return match_number_582(token_940, (function fn_944(message_945) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn");
while (true) {
return fail_571(r_938, message_945);
}
}));
} else {
const recur_946 = $$RT.str(token_940, read1_577(r_938));
token_940 = recur_946;
continue;
}
}
}
})();
}
});
read_number_621;
read_form_622 = (function read_form_947(r_948) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "read-form");
while (true) {
{
const form_949 = read_620(r_948);
($$RT.truthy($$RT.identical(form_949, eof_557)) ? (fail_571(r_948, "EOF while reading")) : (null));
return form_949;
}
}
});
read_form_622;
read_all_623 = (function read_all_950(r_951) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "read-all");
while (true) {
{
const forms_952 = new Array();
return (() => {

while (true) {
{
const form_953 = read_620(r_951);
if ($$RT.truthy($$RT.identical(form_953, eof_557))) {
return forms_952;
} else {
forms_952.push(form_953);
continue;
}
}
}
})();
}
}
});
read_all_623;
read_string_624 = (function read_string_954() {
if (arguments.length === 1) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "read-string");
let source_955 = arguments[0];
while (true) {
return read_string_954(source_955, null);
}
}
if (arguments.length === 2) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "read-string");
let source_956 = arguments[0];
let resolver_957 = arguments[1];
while (true) {
return $$RT.apply($$RT.vector, $$RT.seq(read_all_623(make_reader_590(source_956, (() => {
const or__105_958 = resolver_957;
return ($$RT.truthy(or__105_958) ? (or__105_958) : (default_resolver_589()));
})()))));
}
}
throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "read-string");
});
read_string_624;
read_one_625 = (function read_one_959() {
if (arguments.length === 1) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "read-one");
let source_960 = arguments[0];
while (true) {
return read_one_959(source_960, null);
}
}
if (arguments.length === 2) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "read-one");
let source_961 = arguments[0];
let resolver_962 = arguments[1];
while (true) {
{
const form_964 = read_620(make_reader_590(source_961, (() => {
const or__106_963 = resolver_962;
return ($$RT.truthy(or__106_963) ? (or__106_963) : (default_resolver_589()));
})()));
if ($$RT.truthy($$RT.identical(form_964, eof_557))) {
return null;
} else {
return form_964;
}
}
}
}
throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "read-one");
});
read_one_625;
form_complete_626 = (function form_complete_965(source_966, resolver_967) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "form-complete");
while (true) {
return (() => {
try {
return (() => {
const r_970 = make_reader_590(source_966, (() => {
const or__107_969 = resolver_967;
return ($$RT.truthy(or__107_969) ? (or__107_969) : (default_resolver_589()));
})());
return (() => {

while (true) {
if ($$RT.truthy($$RT.identical(read_620(r_970), eof_557))) {
return true;
} else {
continue;
}
}
})();
})();
} catch (e_968) {
if (e_968 instanceof Error) {
const error_971 = e_968;
return $$RT.not(($$RT.str(error_971.message)).includes("EOF while reading"));
}
throw e_968;
}
})();
}
});
form_complete_626;
export { eof_557 as eof, default_resolver_589 as default_resolver, make_reader_590 as make_reader, read_620 as read, read_string_624 as read_string, read_one_625 as read_one, form_complete_626 as form_complete };
//# sourceMappingURL=reader.js.map
