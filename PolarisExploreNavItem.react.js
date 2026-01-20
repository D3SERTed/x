__d("PolarisExploreNavItem.react", ["IGDSCompassPanoFilledIcon.react", "IGDSCompassPanoOutlineIcon.react", "IGDSSearchPanoFilledIcon.react", "IGDSSearchPanoOutlineIcon.react", "InstagramODS", "PolarisExploreStrings", "PolarisGenericStrings", "PolarisNavigationActionConstants", "PolarisNavigationItem.react", "PolarisPanavisionQEHelpers", "PolarisReactRedux.react", "PolarisRoutes", "XPolarisExploreControllerRouteBuilder", "polarisNavigationSelectors", "qex", "react", "react-compiler-runtime", "useCometRouterLinkEventHandlers", "useExploreSearch", "usePolarisIsOnExplorePage", "usePolarisQueryStore"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useCallback;

    function c(e) {
        var t = o("react-compiler-runtime").c(20),
            n = e.isActivityModalOpen,
            a = e.isSearchSubpanelOpen,
            i = e.onClick,
            l = e.productAttribution,
            u = e.size,
            c = o("PolarisReactRedux.react").useSelector(o("polarisNavigationSelectors").getIsDesktopNavMenuOpen),
            p = o("PolarisReactRedux.react").useSelector(o("polarisNavigationSelectors").getIsDirectDropdownOpen),
            _ = o("PolarisReactRedux.react").useSelector(o("polarisNavigationSelectors").getIsLiveCreationModalOpen),
            f = r("usePolarisIsOnExplorePage")(),
            g = !n && !c && !p && !_ && !a && f,
            h = o("useExploreSearch").isExploreSearchEnabled(),
            y = h || !o("PolarisPanavisionQEHelpers").hasSearchNavItem(),
            C;
        g ? C = r(y ? "IGDSSearchPanoFilledIcon.react" : "IGDSCompassPanoFilledIcon.react") : C = r(y ? "IGDSSearchPanoOutlineIcon.react" : "IGDSCompassPanoOutlineIcon.react");
        var b = C,
            v;
        t[0] !== i ? (v = function() {
            i && i(), r("InstagramODS").incr("web.navigation.click.desktop.explore")
        }, t[0] = i, t[1] = v) : v = t[1];
        var S = v,
            R = h ? o("PolarisGenericStrings").SEARCH_TEXT : o("PolarisExploreStrings").EXPLORE_TEXT,
            L;
        t[2] !== b || t[3] !== u ? (L = s.jsx(b, {
            alt: R,
            size: u
        }), t[2] = b, t[3] = u, t[4] = L) : L = t[4];
        var E = L,
            k = r("usePolarisQueryStore")(),
            I;
        t[5] === Symbol.for("react.memo_cache_sentinel") ? (I = {
            dispatcherExtras: null,
            href: r("XPolarisExploreControllerRouteBuilder").buildURL({}),
            isRouterLink: !0,
            prefetchQueriesOnHover: !0,
            rel: null,
            target: null
        }, t[5] = I) : I = t[5];
        var T = r("useCometRouterLinkEventHandlers")(I),
            D = T.onHoverEnd,
            x = T.onHoverStart,
            $;
        t[6] !== D ? ($ = D === void 0 ? m : D, t[6] = D, t[7] = $) : $ = t[7];
        var P = $,
            N;
        t[8] !== x ? (N = x === void 0 ? d : x, t[8] = x, t[9] = N) : N = t[9];
        var M = N,
            w;
        t[10] !== M || t[11] !== k ? (w = function(t) {
            r("qex")._("1524") === !0 ? M(t) : k.loadGetQuery(["/api/v1/discover/web/explore_grid/", {
                query: {
                    include_fixed_destinations: !0,
                    is_nonpersonalized_explore: !1,
                    is_prefetch: !1,
                    module: "explore_popular",
                    omit_cover_media: !1
                }
            }])
        }, t[10] = M, t[11] = k, t[12] = w) : w = t[12];
        var A = w,
            F;
        return t[13] !== S || t[14] !== A || t[15] !== E || t[16] !== g || t[17] !== P || t[18] !== l ? (F = s.jsx(r("PolarisNavigationItem.react"), {
            actionName: "userMenuExploreClick",
            href: o("PolarisRoutes").DISCOVER_MEDIA_PATH,
            icon: E,
            isActive: g,
            label: R,
            onClick: S,
            onHoverEnd: P,
            onHoverStart: A,
            productAttribution: l,
            section: o("PolarisNavigationActionConstants").NAVIGATION_SECTION_SEARCH_EXPLORE
        }), t[13] = S, t[14] = A, t[15] = E, t[16] = g, t[17] = P, t[18] = l, t[19] = F) : F = t[19], F
    }

    function d() {}

    function m() {}
    l.default = c
}), 98)