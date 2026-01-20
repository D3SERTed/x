__d("usePolarisLogCTAImpressionWhenViewedRef.react", ["PolarisLoggedOutCtaImpressionLogger", "emptyFunction", "react", "react-compiler-runtime", "usePolarisPageID", "useVPVDImpression"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useRef;

    function u(e, t, n) {
        var a = o("react-compiler-runtime").c(9),
            i;
        a[0] !== t ? (i = t === void 0 ? {} : t, a[0] = t, a[1] = i) : i = a[1];
        var l = i,
            u = r("usePolarisPageID")(),
            c = s(!1),
            d;
        a[2] !== n || a[3] !== e || a[4] !== l || a[5] !== u ? (d = function() {
            c.current || (o("PolarisLoggedOutCtaImpressionLogger").logLoggedOutCtaImpressionEvent(e, u, l, n), c.current = !0)
        }, a[2] = n, a[3] = e, a[4] = l, a[5] = u, a[6] = d) : d = a[6];
        var m = d,
            p;
        a[7] !== m ? (p = {
            onVPVDEnd: r("emptyFunction"),
            onVPVDStart: m
        }, a[7] = m, a[8] = p) : p = a[8];
        var _ = r("useVPVDImpression")(p),
            f = _[0];
        return f
    }
    l.default = u
}), 98)