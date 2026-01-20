__d("PolarisQPNidoEnrollmentInterstitial.react", ["PolarisDismissEntry", "PolarisNidoEnrollmentDialog.entrypoint", "react", "react-compiler-runtime", "useIGDSEntryPointDialog"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useEffect,
        c = s.useRef;

    function d() {
        var e = o("react-compiler-runtime").c(4),
            t;
        e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = {
            routeParams: {},
            routeProps: {}
        }, e[0] = t) : t = e[0];
        var n = r("useIGDSEntryPointDialog")(r("PolarisNidoEnrollmentDialog.entrypoint"), t),
            a = n[0],
            i = c(!1),
            l, s;
        return e[1] !== a ? (l = function() {
            i.current === !1 && !o("PolarisDismissEntry").isDismissed(o("PolarisDismissEntry").NIDO_ENROLLMENT_TYPE) && (i.current = !0, a({}))
        }, s = [a], e[1] = a, e[2] = l, e[3] = s) : (l = e[2], s = e[3]), u(l, s), null
    }
    l.default = d
}), 98)