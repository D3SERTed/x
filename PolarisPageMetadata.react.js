__d("PolarisPageMetadata.react", ["PolarisGetRoutePageLogging", "PolarisPageTitle.react", "PolarisTimeSpent", "PolarisTimeSpentNavigation", "react", "react-compiler-runtime", "useCometRouterState"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useEffect;

    function c(e) {
        var t = o("react-compiler-runtime").c(11),
            n = e.id,
            a = e.skipAppTitleBreadcrumb,
            i = e.title,
            l = a === void 0 ? !1 : a,
            c = r("useCometRouterState")(),
            d;
        t[0] !== c ? (d = c != null ? o("PolarisGetRoutePageLogging").getRoutePageLogging(c) : void 0, t[0] = c, t[1] = d) : d = t[1];
        var m = d,
            p;
        t[2] !== n || t[3] !== (m == null ? void 0 : m.params) ? (p = function() {
            r("PolarisTimeSpent").shouldLogInPageMetadata() && o("PolarisTimeSpentNavigation").setPage(n, m == null ? void 0 : m.params)
        }, t[2] = n, t[3] = m == null ? void 0 : m.params, t[4] = p) : p = t[4];
        var _ = m == null ? void 0 : m.params,
            f;
        t[5] !== n || t[6] !== _ ? (f = [n, _], t[5] = n, t[6] = _, t[7] = f) : f = t[7], u(p, f);
        var g;
        return t[8] !== l || t[9] !== i ? (g = s.jsx(r("PolarisPageTitle.react"), {
            skipAppTitleBreadcrumb: l,
            title: i
        }), t[8] = l, t[9] = i, t[10] = g) : g = t[10], g
    }
    l.default = c
}), 98)