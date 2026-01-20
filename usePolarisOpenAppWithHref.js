__d("usePolarisOpenAppWithHref", ["PolarisIgLiteCarbonUpsellsUtils", "PolarisOpenAppWithHrefFlags", "PolarisOpenInApp", "polarisNavigationSelectors", "react", "react-compiler-runtime", "useCurrentRoute", "usePolarisOpenApp"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useMemo;

    function u() {
        var e = o("react-compiler-runtime").c(16),
            t = r("useCurrentRoute")(),
            n = (t == null ? void 0 : t.url) || "",
            a;
        e[0] !== n ? (a = o("polarisNavigationSelectors").resolveRouteToDeepLink({
            catchIndividualLinkErrorsGracefully: !0,
            displayedRoute: n
        }), e[0] = n, e[1] = a) : a = e[1];
        var i = a,
            l = i.android,
            s = i.ios,
            u = i.originalPath,
            c = o("PolarisOpenAppWithHrefFlags").usePolarisOpenAppHrefFlagsContext(),
            d;
        e[2] === Symbol.for("react.memo_cache_sentinel") ? (d = o("PolarisIgLiteCarbonUpsellsUtils").isIgLiteCarbonUpsellsEligible(), e[2] = d) : d = e[2];
        var m = d,
            p;
        if (e[3] !== l || e[4] !== c.preferAndroidForSSRHref || e[5] !== s || e[6] !== u) {
            var _;
            p = (_ = o("PolarisOpenInApp").getOpenInAppHref({
                androidAppLink: l,
                iOSAppLink: s,
                isIgLiteCarbonDeeplink: c.preferAndroidForSSRHref ? !1 : m,
                isInstagramLiteCarbon: m,
                originalPath: u
            })) != null ? _ : void 0, e[3] = l, e[4] = c.preferAndroidForSSRHref, e[5] = s, e[6] = u, e[7] = p
        } else p = e[7];
        var f = p,
            g = r("usePolarisOpenApp")(),
            h;
        e[8] !== l || e[9] !== s || e[10] !== g || e[11] !== u ? (h = function(t, n) {
            g(babelHelpers.extends({
                androidAppLink: l,
                iOSAppLink: s,
                originalPath: u
            }, t), n)
        }, e[8] = l, e[9] = s, e[10] = g, e[11] = u, e[12] = h) : h = e[12];
        var y = h,
            C;
        return e[13] !== y || e[14] !== f ? (C = {
            href: f,
            openApp: y
        }, e[13] = y, e[14] = f, e[15] = C) : C = e[15], C
    }
    l.default = u
}), 98)