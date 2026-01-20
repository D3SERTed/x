__d("PolarisHSnapScrollHooks.react", ["react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useCallback;

    function u(e) {
        var t = o("react-compiler-runtime").c(2),
            n;
        return t[0] !== e ? (n = function(n) {
            var t = e.current;
            if (t != null) {
                var r = t.getVisible(),
                    o = r.endPct,
                    a = r.startPct;
                (n <= Math.ceil(a) || n >= Math.floor(o)) && t.snapToIndex(n)
            }
        }, t[0] = e, t[1] = n) : n = t[1], n
    }
    l.useHSnapScrollFocusCallback = u
}), 98)