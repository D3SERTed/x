__d("CometDarkModeRootClass", ["ExecutionEnvironment", "StyleXSheet"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(e, t, n) {
        n ? e.classList.add(t) : e.classList.remove(t)
    }

    function u(e) {
        c(e ? "ENABLED" : "DISABLED")
    }

    function c(t) {
        if ((e || (e = r("ExecutionEnvironment"))).canUseDOM) {
            var n = window.document.documentElement;
            s(n, r("StyleXSheet").DARK_MODE_CLASS_NAME, t === "ENABLED"), s(n, r("StyleXSheet").LIGHT_MODE_CLASS_NAME, t === "DISABLED" || t === "UNDECLARED")
        }
    }
    l.toggleDarkModeRootClass = u, l.updateDarkModeRootClass = c
}), 98)