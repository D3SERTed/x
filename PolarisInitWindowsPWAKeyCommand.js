__d("PolarisInitWindowsPWAKeyCommand", ["ExecutionEnvironment", "PolarisUA"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = !1;

    function u() {
        s || (e || (e = r("ExecutionEnvironment"))).canUseDOM && o("PolarisUA").isDesktopPWA() && (window.addEventListener("keydown", function(e) {
            e.ctrlKey && e.key === "r" && window.location.reload()
        }), s = !0)
    }
    l.default = u
}), 98)