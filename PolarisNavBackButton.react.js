__d("PolarisNavBackButton.react", ["PolarisGenericNavBackButton.react", "isStringNullOrEmpty", "polarisLogAction", "react", "react-compiler-runtime", "useCometRouterDispatcher", "useRouteReferrer"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useCallback;

    function c(e) {
        var t, n = o("react-compiler-runtime").c(10),
            a = e.analyticsContext,
            i = e.fallbackHref,
            l = e.onClick,
            u = i === void 0 ? "/" : i,
            c = r("useCometRouterDispatcher")(),
            d = (t = r("useRouteReferrer")()) == null ? void 0 : t.url,
            m;
        n[0] !== d ? (m = !r("isStringNullOrEmpty")(d) && !d.startsWith("http"), n[0] = d, n[1] = m) : m = n[1];
        var p = m,
            _;
        n[2] !== a || n[3] !== c || n[4] !== p || n[5] !== l ? (_ = function(t) {
            r("polarisLogAction")("backButtonClick", {
                hasPreviousLocation: p,
                source: a
            }), l == null || l(t), p && (t.preventDefault(), c == null || c.goBack())
        }, n[2] = a, n[3] = c, n[4] = p, n[5] = l, n[6] = _) : _ = n[6];
        var f = _,
            g = p ? void 0 : u,
            h;
        return n[7] !== f || n[8] !== g ? (h = s.jsx(r("PolarisGenericNavBackButton.react"), {
            href: g,
            onClick: f
        }), n[7] = f, n[8] = g, n[9] = h) : h = n[9], h
    }
    l.default = c
}), 98)