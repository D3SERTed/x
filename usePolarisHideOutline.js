__d("usePolarisHideOutline", ["cx", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = u.useEffect,
        d = u.useState,
        m = !1,
        p = "Tab";

    function _() {
        var e = o("react-compiler-runtime").c(6),
            t = d(m),
            n = t[0],
            r = t[1],
            a, i;
        e[0] !== n ? (a = function() {
            function e(t) {
                (t.code === p || t.key === p) && (m = !0, r(m), document.removeEventListener("keydown", e))
            }
            return n || document.addEventListener("keydown", e), (function() {
                document.removeEventListener("keydown", e)
            })
        }, i = [n], e[0] = n, e[1] = a, e[2] = i) : (a = e[1], i = e[2]), c(a, i);
        var l = n ? "" : "_ag7n",
            s;
        return e[3] !== n || e[4] !== l ? (s = [n, l], e[3] = n, e[4] = l, e[5] = s) : s = e[5], s
    }
    l.default = _
}), 98)