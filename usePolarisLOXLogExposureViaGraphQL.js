__d("usePolarisLOXLogExposureViaGraphQL", ["CometRelay", "fetchPolarisLoggedOutExperiment", "promiseDone", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useEffect,
        c = s.useRef;

    function d(e, t) {
        var n = o("react-compiler-runtime").c(4),
            a = o("CometRelay").useRelayEnvironment(),
            i = c(!1),
            l;
        n[0] !== t || n[1] !== a || n[2] !== e ? (l = function() {
            !i.current && e && r("promiseDone")(r("fetchPolarisLoggedOutExperiment")(a, t).finally(function() {
                i.current = !0
            }))
        }, n[0] = t, n[1] = a, n[2] = e, n[3] = l) : l = n[3], u(l, void 0)
    }
    l.default = d
}), 98)