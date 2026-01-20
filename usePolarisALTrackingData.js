__d("usePolarisALTrackingData", ["PolarisTrackingCodeContext", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useContext,
        c = s.useMemo;

    function d() {
        var e = o("react-compiler-runtime").c(2),
            t = u(r("PolarisTrackingCodeContext")),
            n;
        return e[0] !== t ? (n = t.map(m).filter(Boolean), e[0] = t, e[1] = n) : n = e[1], n
    }

    function m(e) {
        return e != null ? {
            is_sponsored: e.isSponsored,
            m_pk: e.m_pk,
            tracking_token: e.trackingToken
        } : null
    }
    l.default = d
}), 98)