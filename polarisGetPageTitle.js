__d("polarisGetPageTitle", ["ExecutionEnvironment", "isStringNullOrEmpty"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s() {
        if ((e || (e = r("ExecutionEnvironment"))).canUseDOM) return document.title;
        var n = t,
            o = n._pageTitleText;
        if (!r("isStringNullOrEmpty")(o)) return o
    }
    l.default = s
}), 98)