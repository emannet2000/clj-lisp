import * as $$RT from "../src/runtime.js";
null;
var js_typeof_28 = new Function("x", "return typeof x");
js_typeof_28;
var js_class_32 = (function js_class_29(x_30) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "js-class");
while (true) {
if ($$RT.truthy($$RT.isSome(x_30))) {
{
const ctor_31 = x_30.constructor;
if ($$RT.truthy($$RT.isSome(ctor_31))) {
return ctor_31.name;
} else {
return null;
}
}
} else {
return null;
}
}
});
js_class_32;
var js_array_QMARK__35 = (function js_array_QMARK__33(x_34) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "js-array?");
while (true) {
return Array.isArray(x_34);
}
});
js_array_QMARK__35;
var plain_object_QMARK__43 = (function plain_object_QMARK__36(x_37) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "plain-object?");
while (true) {
{
const and__1_38 = $$RT.isSome(x_37);
if ($$RT.truthy(and__1_38)) {
{
const and__2_39 = $$RT.eq(js_typeof_28(x_37), "object");
if ($$RT.truthy(and__2_39)) {
{
const and__3_40 = $$RT.not(js_array_QMARK__35(x_37));
if ($$RT.truthy(and__3_40)) {
{
const proto_41 = Object.getPrototypeOf(x_37);
{
const or__4_42 = $$RT.isNil(proto_41);
if ($$RT.truthy(or__4_42)) {
return or__4_42;
} else {
return $$RT.identical(proto_41, Object.prototype);
}
}
}
} else {
return and__3_40;
}
}
} else {
return and__2_39;
}
}
} else {
return and__1_38;
}
}
}
});
plain_object_QMARK__43;
var can_meta_QMARK__52 = (function can_meta_QMARK__44(x_45) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "can-meta?");
while (true) {
{
const or__5_46 = $$RT.isSymbol(x_45);
if ($$RT.truthy(or__5_46)) {
return or__5_46;
} else {
{
const or__6_47 = $$RT.isKeyword(x_45);
if ($$RT.truthy(or__6_47)) {
return or__6_47;
} else {
{
const or__7_48 = $$RT.isList(x_45);
if ($$RT.truthy(or__7_48)) {
return or__7_48;
} else {
{
const or__8_49 = $$RT.isVector(x_45);
if ($$RT.truthy(or__8_49)) {
return or__8_49;
} else {
{
const or__9_50 = $$RT.isMap(x_45);
if ($$RT.truthy(or__9_50)) {
return or__9_50;
} else {
{
const or__10_51 = $$RT.isSet(x_45);
if ($$RT.truthy(or__10_51)) {
return or__10_51;
} else {
return $$RT.isSeq(x_45);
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
can_meta_QMARK__52;
var lazy_seq_QMARK__55 = (function lazy_seq_QMARK__53(x_54) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "lazy-seq?");
while (true) {
return $$RT.eq(js_class_32(x_54), "LazySeq");
}
});
lazy_seq_QMARK__55;
var realize_60 = (function realize_56(form_57) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "realize");
while (true) {
return (() => {
let form_58 = form_57;
while (true) {
if ($$RT.truthy(lazy_seq_QMARK__55(form_58))) {
const recur_59 = form_58.sval();
form_58 = recur_59;
continue;
} else {
return form_58;
}
}
})();
}
});
realize_60;
var call_form_QMARK__66 = (function call_form_QMARK__61(form_62) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "call-form?");
while (true) {
{
const klass_63 = js_class_32(form_62);
{
const or__11_64 = $$RT.eq(klass_63, "PersistentList");
if ($$RT.truthy(or__11_64)) {
return or__11_64;
} else {
{
const or__12_65 = $$RT.eq(klass_63, "Cons");
if ($$RT.truthy(or__12_65)) {
return or__12_65;
} else {
return $$RT.eq(klass_63, "IndexedSeq");
}
}
}
}
}
}
});
call_form_QMARK__66;
var js_lit_QMARK__69 = (function js_lit_QMARK__67(form_68) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "js-lit?");
while (true) {
return $$RT.eq(js_class_32(form_68), "JsLit");
}
});
js_lit_QMARK__69;
var to_array_75 = (function to_array_70(coll_71) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "to-array");
while (true) {
{
const out_72 = new Array();
(() => {
let s_73 = $$RT.seq(realize_60(coll_71));
while (true) {
if ($$RT.truthy(s_73)) {
out_72.push($$RT.first(s_73));
const recur_74 = $$RT.next(s_73);
s_73 = recur_74;
continue;
} else {
return null;
}
}
})();
return out_72;
}
}
});
to_array_75;
export { js_typeof_28 as js_typeof, js_class_32 as js_class, js_array_QMARK__35 as js_array_QMARK_, plain_object_QMARK__43 as plain_object_QMARK_, can_meta_QMARK__52 as can_meta_QMARK_, lazy_seq_QMARK__55 as lazy_seq_QMARK_, realize_60 as realize, call_form_QMARK__66 as call_form_QMARK_, js_lit_QMARK__69 as js_lit_QMARK_, to_array_75 as to_array };
//# sourceMappingURL=util.js.map
