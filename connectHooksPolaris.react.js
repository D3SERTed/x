__d("connectHooksPolaris.react", ["react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref"],
        s, u = s || (s = r("react"));

    function c(e) {
        return function(n) {
            function t(t) {
                var r = o("react-compiler-runtime").c(3),
                    a = e(),
                    i;
                return r[0] !== a || r[1] !== t ? (i = u.jsx(n, babelHelpers.extends({}, t, a)), r[0] = a, r[1] = t, r[2] = i) : i = r[2], i
            }
            return t
        }
    }

    function d(t) {
        return function(r) {
            function n(n) {
                var a = o("react-compiler-runtime").c(7),
                    i, l;
                a[0] !== n ? (l = n.ref, i = babelHelpers.objectWithoutPropertiesLoose(n, e), a[0] = n, a[1] = i, a[2] = l) : (i = a[1], l = a[2]);
                var s = t(),
                    c;
                return a[3] !== s || a[4] !== i || a[5] !== l ? (c = u.jsx(r, babelHelpers.extends({
                    ref: l
                }, i, s)), a[3] = s, a[4] = i, a[5] = l, a[6] = c) : c = a[6], c
            }
            return n
        }
    }
    l.connectHooksPolaris = c, l.connectHooksWithRefPolaris = d
}), 98)