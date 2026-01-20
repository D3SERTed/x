__d("polarisWithForwardRef.react", ["react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref"],
        s, u = s || (s = o("react"));

    function c(t) {
        function n(n) {
            var r = o("react-compiler-runtime").c(6),
                a, i;
            r[0] !== n ? (i = n.ref, a = babelHelpers.objectWithoutPropertiesLoose(n, e), r[0] = n, r[1] = a, r[2] = i) : (a = r[1], i = r[2]);
            var l;
            return r[3] !== a || r[4] !== i ? (l = u.jsx(t, babelHelpers.extends({
                forwardedRef: i
            }, a)), r[3] = a, r[4] = i, r[5] = l) : l = r[5], l
        }
        return n
    }
    l.default = c
}), 98)