__d("usePolarisViewpointSanityCheck", ["react", "react-compiler-runtime", "usePrevious"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useEffect;

    function u(e) {
        var t = o("react-compiler-runtime").c(6),
            n = e.action,
            a = e.id,
            i = e.suppressWarnings,
            l = r("usePrevious")(a),
            u = r("usePrevious")(a),
            c;
        t[0] !== n || t[1] !== a || t[2] !== u || t[3] !== l || t[4] !== i ? (c = function() {
            var e = l !== a
        }, t[0] = n, t[1] = a, t[2] = u, t[3] = l, t[4] = i, t[5] = c) : c = t[5], s(c, void 0)
    }
    l.default = u
}), 98)