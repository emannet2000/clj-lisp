import * as $$RT from "../src/runtime.js";
null;
var require_mod_5 = (function require_mod_1(id_2) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "require-mod");
while (true) {
{
const mod_3 = process.getBuiltinModule("node:module");
const req_4 = mod_3.createRequire(import.meta.url);
return req_4(id_2);
}
}
});
require_mod_5;
var path_mod_7 = (function path_mod_6() {
if (arguments.length !== 0) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "path-mod");
while (true) {
return require_mod_5("node:path");
}
});
path_mod_7;
var fs_mod_9 = (function fs_mod_8() {
if (arguments.length !== 0) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "fs-mod");
while (true) {
return require_mod_5("node:fs");
}
});
fs_mod_9;
var os_mod_11 = (function os_mod_10() {
if (arguments.length !== 0) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "os-mod");
while (true) {
return require_mod_5("node:os");
}
});
os_mod_11;
var url_mod_13 = (function url_mod_12() {
if (arguments.length !== 0) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "url-mod");
while (true) {
return require_mod_5("node:url");
}
});
url_mod_13;
var this_file_15 = (function this_file_14() {
if (arguments.length !== 0) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "this-file");
while (true) {
return $$RT.invoke((url_mod_13()).fileURLToPath, import.meta.url);
}
});
this_file_15;
var runtime_file_22 = (function runtime_file_16() {
if (arguments.length !== 0) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "runtime-file");
while (true) {
{
const path_17 = path_mod_7();
const fs_18 = fs_mod_9();
return (() => {
let dir_19 = path_17.dirname(this_file_15());
while (true) {
{
const candidate_20 = path_17.join(dir_19, "src", "runtime.js");
if ($$RT.truthy(fs_18.existsSync(candidate_20))) {
return path_17.resolve(candidate_20);
} else {
if ($$RT.truthy($$RT.eq(dir_19, path_17.dirname(dir_19)))) {
throw new Error("Cannot find src/runtime.js");
} else {
if ($$RT.truthy($$RT.keyword("else"))) {
const recur_21 = path_17.dirname(dir_19);
dir_19 = recur_21;
continue;
} else {
return null;
}
}
}
}
}
})();
}
}
});
runtime_file_22;
var file_url_25 = (function file_url_23(file_24) {
if (arguments.length !== 1) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "file-url");
while (true) {
return ($$RT.invoke((url_mod_13()).pathToFileURL, file_24)).href;
}
});
file_url_25;
var read_stdin_27 = (function read_stdin_26() {
if (arguments.length !== 0) throw new Error("Wrong number of args (" + arguments.length + ") passed to " + "read-stdin");
while (true) {
return (fs_mod_9()).readFileSync(0, "utf8");
}
});
read_stdin_27;
export { require_mod_5 as require_mod, path_mod_7 as path_mod, fs_mod_9 as fs_mod, os_mod_11 as os_mod, url_mod_13 as url_mod, this_file_15 as this_file, runtime_file_22 as runtime_file, file_url_25 as file_url, read_stdin_27 as read_stdin };
//# sourceMappingURL=host.js.map
