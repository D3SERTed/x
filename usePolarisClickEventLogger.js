__d("usePolarisClickEventLogger", ["PolarisClickEventLoggerContext.react", "PolarisTrackingNodesContext", "react", "react-compiler-runtime", "usePolarisALTrackingData"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useCallback,
        c = s.useContext;

    function d() {
        var e = o("react-compiler-runtime").c(6),
            t = c(r("PolarisClickEventLoggerContext.react")),
            n = c(r("PolarisTrackingNodesContext")),
            a = r("usePolarisALTrackingData")(),
            i;
        e[0] !== a ? (i = a.map(m), e[0] = a, e[1] = i) : i = e[1];
        var l = i,
            s;
        return e[2] !== t || e[3] !== n || e[4] !== l ? (s = function(r, o, a) {
            t(r, n, l, o, a)
        }, e[2] = t, e[3] = n, e[4] = l, e[5] = s) : s = e[5], s
    }

    function m(e) {
        return e != null ? JSON.stringify(e) : ""
    }
    l.default = d
}), 98)