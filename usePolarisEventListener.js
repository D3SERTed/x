__d("usePolarisEventListener", ["CometEventListener", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useEffect,
        c = s.useRef;

    function d(e, t, n, a) {
        var i = o("react-compiler-runtime").c(8),
            l;
        i[0] !== a ? (l = a === void 0 ? {
            capture: !1
        } : a, i[0] = a, i[1] = l) : l = i[1];
        var s = l,
            d = c(null),
            m, p;
        i[2] !== t || i[3] !== n || i[4] !== s || i[5] !== e ? (m = function() {
            return e && (d.current = r("CometEventListener").addListenerWithOptions(e, t, n, s)), (function() {
                d.current && (d.current.remove(), d.current = null)
            })
        }, p = [t, n, s, e], i[2] = t, i[3] = n, i[4] = s, i[5] = e, i[6] = m, i[7] = p) : (m = i[6], p = i[7]), u(m, p)
    }
    l.default = d
}), 98)