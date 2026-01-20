__d("usePolarisFeedVariantScrollRestore", ["CometRouteParams", "PolarisFeedVariants", "PolarisScrollPositionHistory", "react", "react-compiler-runtime", "usePolarisIsOnFeedPage", "usePrevious"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useLayoutEffect,
        c = s.useState;

    function d() {
        var e = o("react-compiler-runtime").c(8),
            t = r("usePolarisIsOnFeedPage")(),
            n = c(0),
            a = n[0],
            i = n[1],
            l = o("CometRouteParams").useRouteParams(),
            s;
        if (e[0] !== (l == null ? void 0 : l.variant)) {
            var d;
            s = (d = r("PolarisFeedVariants").cast(String(l == null ? void 0 : l.variant))) != null ? d : "home", e[0] = l == null ? void 0 : l.variant, e[1] = s
        } else s = e[1];
        var m = s,
            p = r("usePrevious")(m),
            _, f;
        e[2] !== t || e[3] !== p || e[4] !== a || e[5] !== m ? (_ = function() {
            t && (p === "home" && m !== "home" ? (i(window.scrollY), o("PolarisScrollPositionHistory").setScrollPosition(null, 0, 0)) : p != null && p !== "home" && m === "home" && o("PolarisScrollPositionHistory").setScrollPosition(null, 0, a))
        }, f = [t, i, p, m, a], e[2] = t, e[3] = p, e[4] = a, e[5] = m, e[6] = _, e[7] = f) : (_ = e[6], f = e[7]), u(_, f)
    }
    l.default = d
}), 98)