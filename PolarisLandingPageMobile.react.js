__d("PolarisLandingPageMobile.react", ["CometRouteURL", "IGDSBox.react", "PolarisAuthFormCard.react", "PolarisLandingPageModals.react", "PolarisLandingPageWrapper.react", "PolarisMobileLandingPageLayoutWrapper.react", "PolarisMobileNavLoggedOutUtils", "PolarisNavigationActionConstants", "PolarisNavigationActions", "PolarisReactRedux.react", "URI", "react", "react-compiler-runtime", "useHasLoggedOutMobileBottomNav", "usePolarisLOXMobileHomepageDesign", "usePolarisRouteConfig"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c = u || (u = r("react")),
        d = (e || (e = o("react"))).useEffect;

    function m() {
        var e = o("react-compiler-runtime").c(9),
            t = o("PolarisReactRedux.react").useDispatch(),
            n = o("CometRouteURL").useRouteURL(),
            a = r("useHasLoggedOutMobileBottomNav")(),
            i = r("usePolarisLOXMobileHomepageDesign")(),
            l = i.isLOXMobileHomepageDesign,
            u = r("usePolarisRouteConfig")(),
            m = u.showBrandingPageWithNav,
            p = l || m,
            _, f;
        e[0] !== n || e[1] !== t || e[2] !== a ? (_ = function() {
            if (a) {
                var e = function() {
                    var e = o("PolarisMobileNavLoggedOutUtils").getTypeFromQueryParam(new(s || (s = r("URI")))(n).getQueryData()[o("PolarisMobileNavLoggedOutUtils").NAV_BAR_QUERY_PARAM]);
                    e != null ? t(o("PolarisNavigationActions").setNavSelection(e)) : t(o("PolarisNavigationActions").setNavSelection(o("PolarisNavigationActionConstants").NAVIGATION_SECTION_LANDING))
                };
                e()
            }
        }, f = [n, t, a], e[0] = n, e[1] = t, e[2] = a, e[3] = _, e[4] = f) : (_ = e[3], f = e[4]), d(_, f);
        var g, h;
        e[5] === Symbol.for("react.memo_cache_sentinel") ? (g = c.jsx(r("PolarisLandingPageWrapper.react"), {
            children: c.jsx(r("IGDSBox.react"), {
                "data-testid": void 0,
                width: "100%",
                children: c.jsx(r("PolarisAuthFormCard.react"), {})
            })
        }), h = c.jsx(r("PolarisLandingPageModals.react"), {}), e[5] = g, e[6] = h) : (g = e[5], h = e[6]);
        var y;
        return e[7] !== p ? (y = c.jsxs(r("PolarisMobileLandingPageLayoutWrapper.react"), {
            hideBranding: p,
            hideLanguageSwitcher: p,
            children: [g, h]
        }), e[7] = p, e[8] = y) : y = e[8], y
    }
    l.default = m
}), 98)