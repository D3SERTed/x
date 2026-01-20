__d("usePolarisTrackingDataProfileURLParams", ["PolarisTrackingCodeContext", "PolarisTrackingConstants", "PolarisTrackingNodesContext", "react", "react-compiler-runtime", "uuidv4"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useContext;

    function u(e, t, n) {
        var a, i, l = o("react-compiler-runtime").c(13),
            u = s(r("PolarisTrackingCodeContext")).filter(d),
            m = s(r("PolarisTrackingNodesContext"));
        if (u.length === 0) {
            var p;
            return l[0] === Symbol.for("react.memo_cache_sentinel") ? (p = {}, l[0] = p) : p = l[0], p
        }
        var _ = o("PolarisTrackingConstants").ENABLE_PERSISTENT_CTA,
            f = e || void 0,
            g = o("PolarisTrackingConstants").ENTRY_POINT,
            h = o("PolarisTrackingConstants").EVENT_TRACE_ID,
            y;
        l[1] === Symbol.for("react.memo_cache_sentinel") ? (y = r("uuidv4")(), l[1] = y) : y = l[1];
        var C = o("PolarisTrackingConstants").M_PK,
            b = (a = u[0]) == null ? void 0 : a.m_pk,
            v = o("PolarisTrackingConstants").SOCIAL_CONTEXT_TYPE,
            S = o("PolarisTrackingConstants").TRACKING_CODE_PARAM,
            R = u.map(c),
            L;
        l[2] !== m ? (L = JSON.stringify(m), l[2] = m, l[3] = L) : L = l[3];
        var E = (i = u[0]) == null ? void 0 : i.trackingToken,
            k;
        if (l[4] !== t || l[5] !== n || l[6] !== f || l[7] !== L || l[8] !== E || l[9] !== y || l[10] !== b || l[11] !== R) {
            var I;
            k = (I = {}, I[_] = f, I[g] = t, I[h] = y, I[C] = b, I[v] = n, I[S] = R, I[o("PolarisTrackingConstants").TRACKING_NODE_PARAM] = L, I[o("PolarisTrackingConstants").TRACKING_TOKEN] = E, I), l[4] = t, l[5] = n, l[6] = f, l[7] = L, l[8] = E, l[9] = y, l[10] = b, l[11] = R, l[12] = k
        } else k = l[12];
        return k
    }

    function c(e) {
        return e == null ? void 0 : e.trackingToken
    }

    function d(e) {
        return e == null ? void 0 : e.isSponsored
    }

    function m(e, t, n, r, o) {
        return {
            a_mpk: t,
            a_tt: e,
            enable_persistent_cta: n,
            entry_point: r,
            sc_t: o
        }
    }
    l.usePolarisTrackingDataProfileURLParams = u, l.getTrackingDataProfileURLParams = m
}), 98)