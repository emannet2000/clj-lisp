import * as $$RT from "./src/runtime.js";
import * as clj_lisp_host_2073 from "./clj_lisp/host.js";
import * as clj_lisp_compiler_2083 from "./clj_lisp/compiler.js";
import * as clj_lisp_reader_2101 from "./clj_lisp/reader.js";
null;
var join_with_2045 = (function join_with_2042(sep_2043, parts_2044) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "join-with");
while (true) {
return parts_2044.join(sep_2043);
}
});
join_with_2045;
var usage_2047 = (function usage_2046() {
if (arguments.length !== 0) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "usage");
while (true) {
return "clj-lisp — compile a ClojureScript-style Lisp to JavaScript\n\nUsage\n  clj-lisp compile <file.cljs> -o <file.js> [-p <src-dir>]\n  clj-lisp run <file.cljs> [-p <src-dir>]\n  clj-lisp repl\n  clj-lisp eval <code>\n  clj-lisp eval                 read code from stdin\n\n-p, --src     directory searched for namespaces (app.util → app/util.cljs)\n-o, --output  file to write\n";
}
});
usage_2047;
var parse_args_2060 = (function parse_args_2048(argv_2049) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "parse-args");
while (true) {
{
const parsed_2050 = ({help: false, output: null, src: new Array(), rest: new Array()});
(() => {
let i_2051 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_2051, $$RT.alength(argv_2049)))) {
{
const arg_2052 = $$RT.aget(argv_2049, i_2051);
if ($$RT.truthy((() => {
const or__211_2053 = $$RT.eq(arg_2052, "-h");
return ($$RT.truthy(or__211_2053) ? (or__211_2053) : ($$RT.eq(arg_2052, "--help")));
})())) {
(parsed_2050.help = true);
const recur_2054 = $$RT.inc(i_2051);
i_2051 = recur_2054;
continue;
} else {
if ($$RT.truthy((() => {
const or__212_2055 = $$RT.eq(arg_2052, "-o");
return ($$RT.truthy(or__212_2055) ? (or__212_2055) : ($$RT.eq(arg_2052, "--output")));
})())) {
(parsed_2050.output = $$RT.aget(argv_2049, $$RT.inc(i_2051)));
const recur_2056 = $$RT.add(i_2051, 2);
i_2051 = recur_2056;
continue;
} else {
if ($$RT.truthy((() => {
const or__213_2057 = $$RT.eq(arg_2052, "-p");
return ($$RT.truthy(or__213_2057) ? (or__213_2057) : ($$RT.eq(arg_2052, "--src")));
})())) {
(parsed_2050.src).push($$RT.aget(argv_2049, $$RT.inc(i_2051)));
const recur_2058 = $$RT.add(i_2051, 2);
i_2051 = recur_2058;
continue;
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
(parsed_2050.rest).push(arg_2052);
const recur_2059 = $$RT.inc(i_2051);
i_2051 = recur_2059;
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
})();
return parsed_2050;
}
}
});
parse_args_2060;
var fail_2066 = (function fail_2061(error_2062) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fail");
while (true) {
($$RT.truthy((() => {
const and__214_2063 = error_2062;
return ($$RT.truthy(and__214_2063) ? (error_2062.located) : (and__214_2063));
})()) ? (console.error(error_2062.message)) : (($$RT.truthy((() => {
const and__215_2064 = error_2062;
return ($$RT.truthy(and__215_2064) ? (error_2062.stack) : (and__215_2064));
})()) ? (console.error(error_2062.stack)) : (($$RT.truthy($$RT.keyword("else")) ? (console.error(($$RT.truthy((() => {
const and__216_2065 = error_2062;
return ($$RT.truthy(and__216_2065) ? (error_2062.message) : (and__216_2065));
})()) ? (error_2062.message) : (error_2062)))) : (null))))));
return (process.exitCode = 1);
}
});
fail_2066;
var source_paths_2074 = (function source_paths_2067(parsed_2068, file_2069) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "source-paths");
while (true) {
{
const paths_2070 = new Array();
(() => {
let i_2071 = 0;
while (true) {
if ($$RT.truthy($$RT.lt(i_2071, $$RT.alength(parsed_2068.src)))) {
paths_2070.push($$RT.aget(parsed_2068.src, i_2071));
const recur_2072 = $$RT.inc(i_2071);
i_2071 = recur_2072;
continue;
} else {
return null;
}
}
})();
paths_2070.push(process.cwd());
($$RT.truthy(file_2069) ? (paths_2070.unshift((clj_lisp_host_2073.path_mod()).dirname((clj_lisp_host_2073.path_mod()).resolve(file_2069)))) : (null));
return paths_2070;
}
}
});
source_paths_2074;
var run_file_2088 = (function run_file_2075(file_2076, parsed_2077) {
if (arguments.length !== 2) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "run-file");
while (true) {
($$RT.truthy($$RT.isFn(process.setSourceMapsEnabled)) ? (process.setSourceMapsEnabled(true)) : (null));
{
const fs_2078 = clj_lisp_host_2073.fs_mod();
const path_2079 = clj_lisp_host_2073.path_mod();
const os_2080 = clj_lisp_host_2073.os_mod();
const dir_2081 = fs_2078.mkdtempSync(path_2079.join(os_2080.tmpdir(), "clj-lisp-"));
const output_2082 = path_2079.join(dir_2081, "program.js");
clj_lisp_compiler_2083.compile_file(file_2076, output_2082, ({outDir: dir_2081, sourcePaths: source_paths_2074(parsed_2077, file_2076)}));
return (import(clj_lisp_host_2073.file_url(output_2082))).then((function fn_2084(__2085) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn");
while (true) {
return null;
}
}), (function fn_2086(error_2087) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn");
while (true) {
return fail_2066(error_2087);
}
}));
}
}
});
run_file_2088;
var prompt_for_2093 = (function prompt_for_2089(rl_2090, buffer_2091, env_2092) {
if (arguments.length !== 3) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "prompt-for");
while (true) {
rl_2090.setPrompt(($$RT.truthy($$RT.isPos($$RT.count($$RT.deref(buffer_2091)))) ? ("... ") : ($$RT.str(env_2092.ns, "=> "))));
return rl_2090.prompt();
}
});
prompt_for_2093;
var repl_2106 = (function repl_2094() {
if (arguments.length !== 0) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "repl");
while (true) {
{
const env_2095 = clj_lisp_compiler_2083.create_env(({mode: "eval"}));
const readline_2096 = clj_lisp_host_2073.require_mod("node:readline");
const rl_2097 = readline_2096.createInterface(({input: process.stdin, output: process.stdout, prompt: "user=> "}));
const buffer_2098 = $$RT.atom("");
rl_2097.on("line", (function fn_2099(line_2100) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn");
while (true) {
$$RT.reset(buffer_2098, $$RT.str($$RT.deref(buffer_2098), ($$RT.truthy($$RT.isPos($$RT.count($$RT.deref(buffer_2098)))) ? ("\n") : ("")), line_2100));
if ($$RT.truthy($$RT.eq(($$RT.deref(buffer_2098)).trim(), ""))) {
$$RT.reset(buffer_2098, "");
return prompt_for_2093(rl_2097, buffer_2098, env_2095);
} else {
if ($$RT.truthy(clj_lisp_reader_2101.form_complete($$RT.deref(buffer_2098), env_2095))) {
(() => {
try {
return (() => {
const value_2103 = clj_lisp_compiler_2083.execute($$RT.deref(buffer_2098), ({env: env_2095}));
return console.log($$RT.prStr(value_2103));
})();
} catch (e_2102) {
if (e_2102 instanceof Error) {
const error_2104 = e_2102;
return console.error(error_2104.message);
}
throw e_2102;
}
})();
$$RT.reset(buffer_2098, "");
return prompt_for_2093(rl_2097, buffer_2098, env_2095);
} else {
return prompt_for_2093(rl_2097, buffer_2098, env_2095);
}
}
}
}));
rl_2097.on("close", (function fn_2105() {
if (arguments.length !== 0) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fn");
while (true) {
return process.exit(0);
}
}));
return prompt_for_2093(rl_2097, buffer_2098, env_2095);
}
}
});
repl_2106;
var _main_2123 = (function _main_2107() {
if (arguments.length !== 0) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "-main");
while (true) {
{
const argv_2108 = (process.argv).slice(2);
const command_2109 = $$RT.aget(argv_2108, 0);
const parsed_2110 = parse_args_2060(argv_2108.slice(1));
if ($$RT.truthy((() => {
const or__217_2111 = $$RT.isNil(command_2109);
return ($$RT.truthy(or__217_2111) ? (or__217_2111) : ((() => {
const or__218_2112 = parsed_2110.help;
return ($$RT.truthy(or__218_2112) ? (or__218_2112) : ($$RT.eq(command_2109, "help")));
})()));
})())) {
return (process.stdout).write(usage_2047());
} else {
if ($$RT.truthy($$RT.eq(command_2109, "compile"))) {
{
const file_2113 = $$RT.aget(parsed_2110.rest, 0);
if ($$RT.truthy((() => {
const or__219_2114 = $$RT.not(file_2113);
return ($$RT.truthy(or__219_2114) ? (or__219_2114) : ($$RT.not(parsed_2110.output)));
})())) {
return fail_2066(new Error("compile requires a source file and -o output.js"));
} else {
return (() => {
try {
return clj_lisp_compiler_2083.compile_file(file_2113, parsed_2110.output, ({sourcePaths: source_paths_2074(parsed_2110, file_2113)}));
} catch (e_2115) {
if (e_2115 instanceof Error) {
const error_2116 = e_2115;
return fail_2066(error_2116);
}
throw e_2115;
}
})();
}
}
} else {
if ($$RT.truthy($$RT.eq(command_2109, "run"))) {
{
const file_2117 = $$RT.aget(parsed_2110.rest, 0);
if ($$RT.truthy(file_2117)) {
return (() => {
try {
return run_file_2088(file_2117, parsed_2110);
} catch (e_2118) {
if (e_2118 instanceof Error) {
const error_2119 = e_2118;
return fail_2066(error_2119);
}
throw e_2118;
}
})();
} else {
return fail_2066(new Error("run requires a source file"));
}
}
} else {
if ($$RT.truthy($$RT.eq(command_2109, "eval"))) {
return (() => {
try {
return (() => {
const source_2121 = ($$RT.truthy($$RT.isPos($$RT.alength(parsed_2110.rest))) ? (join_with_2045(" ", parsed_2110.rest)) : (clj_lisp_host_2073.read_stdin()));
return console.log($$RT.prStr(clj_lisp_compiler_2083.execute(source_2121, ({sourcePaths: source_paths_2074(parsed_2110, null)}))));
})();
} catch (e_2120) {
if (e_2120 instanceof Error) {
const error_2122 = e_2120;
return fail_2066(error_2122);
}
throw e_2120;
}
})();
} else {
if ($$RT.truthy($$RT.eq(command_2109, "repl"))) {
return repl_2106();
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
return fail_2066(new Error($$RT.str("Unknown command: ", command_2109, "\n\n", usage_2047())));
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
});
_main_2123;
_main_2123();
export { _main_2123 as _main };
//# sourceMappingURL=cljs.js.map
