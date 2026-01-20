__d("GHLDetectionUtilsPreludeSafe", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e) {
        return typeof e.replace == "function" ? e.replace(/\n/g, " ").replace(/\s+/g, " ") : null
    }

    function l() {
        return typeof JSON.parse == "function" && !(JSON.parse.toString === JSON.parse.toString.toString && e(JSON.parse.toString()) === "function parse() { [native code] }" && e(JSON.parse.toString.toString()) === "function toString() { [native code] }")
    }
    i.normalize = e, i.isJSONParseShimmedImpl = l
}), 66)