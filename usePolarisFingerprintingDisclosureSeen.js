__d("usePolarisFingerprintingDisclosureSeen", ["PolarisWebStorage", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useState,
        u = "loggedOutFingerprintingDisclosureSeen",
        c = "1";

    function d() {
        var e = o("react-compiler-runtime").c(4),
            t;
        e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = m(), e[0] = t) : t = e[0];
        var n = s(t),
            r = n[0],
            a = n[1],
            i;
        e[1] === Symbol.for("react.memo_cache_sentinel") ? (i = function() {
            p(), a(!0)
        }, e[1] = i) : i = e[1];
        var l = i,
            u;
        return e[2] !== r ? (u = [r, l], e[2] = r, e[3] = u) : u = e[3], u
    }

    function m() {
        if (r("PolarisWebStorage").isSessionStorageSupported()) {
            var e = r("PolarisWebStorage").getSessionStorage();
            if (e != null && e.getItem(u) === c) return !0
        }
        return !1
    }

    function p() {
        if (r("PolarisWebStorage").isSessionStorageSupported()) {
            var e = r("PolarisWebStorage").getSessionStorage();
            e != null && e.setItem(u, c)
        }
    }
    l.default = d
}), 98)