__d("PolarisMobileNavLoggedOut.react", ["IGDSBox.react", "IGDSHomePanoFilledIcon.react", "IGDSHomePanoOutlineIcon.react", "IGDSHomePrismFilledIcon.react", "IGDSHomePrismOutlineIcon.react", "IGDSLoggedOutDirectRebrandPrismNavUtils", "IGDSMessagesFilledIcon.react", "IGDSMessagesOutlineIcon.react", "IGDSReelsPanoFilled24dpIcon.react", "IGDSReelsPanoFilledIcon.react", "IGDSReelsPanoOutline24dpIcon.react", "IGDSReelsPanoOutlineIcon.react", "IGDSSearchPanoFilledIcon.react", "IGDSSearchPanoOutlineIcon.react", "IGDSUserCirclePrismFilled24Icon.react", "IGDSUserCirclePrismOutline24Icon.react", "IGDSUserPrismFilled24Icon.react", "IGDSUserPrismOutline24Icon.react", "PolarisMobileNavLoggedInButton.react", "PolarisMobileNavLoggedOutUtils", "PolarisNavigationActionConstants", "PolarisNavigationStrings", "PolarisRoutes", "XPolarisFeedControllerRouteBuilder", "XPolarisLoggedOutUpsellControllerRouteBuilder", "polarisLogAction", "react", "react-compiler-runtime", "usePolarisPageID"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useEffect,
        c = function(t) {
            var e;
            switch (t) {
                case o("PolarisNavigationActionConstants").NAVIGATION_SECTION_DIRECT:
                    return r("XPolarisLoggedOutUpsellControllerRouteBuilder").buildURL({
                        upsell: "direct"
                    });
                case o("PolarisNavigationActionConstants").NAVIGATION_SECTION_OWN_PROFILE:
                    return r("XPolarisLoggedOutUpsellControllerRouteBuilder").buildURL({
                        upsell: "profile"
                    });
                default:
            }
            return r("XPolarisFeedControllerRouteBuilder").buildURL({
                nb: (e = o("PolarisMobileNavLoggedOutUtils").getQueryParam(t)) != null ? e : ""
            }).toString()
        };

    function d(e) {
        var t = o("react-compiler-runtime").c(51),
            n = e.color,
            a = e.navSelection,
            i = e.onNavClick,
            l = e.productAttribution,
            d = r("usePolarisPageID")(),
            m, p;
        t[0] !== d ? (m = function() {
            r("polarisLogAction")("navBarImpression", {
                source: d
            })
        }, p = [d], t[0] = d, t[1] = m, t[2] = p) : (m = t[1], p = t[2]), u(m, p);
        var _;
        t[3] !== a || t[4] !== i || t[5] !== d ? (_ = function(t) {
            r("polarisLogAction")("navBarClick", {
                current_nav_tab: a,
                destination_nav_tab: t,
                source: d
            }), i(t)
        }, t[3] = a, t[4] = i, t[5] = d, t[6] = _) : _ = t[6];
        var f = _,
            g = o("IGDSLoggedOutDirectRebrandPrismNavUtils").enableLoggedOutPrismNav(),
            h = r(g === !0 ? "IGDSHomePrismFilledIcon.react" : "IGDSHomePanoFilledIcon.react"),
            y = r(g === !0 ? "IGDSHomePrismOutlineIcon.react" : "IGDSHomePanoOutlineIcon.react"),
            C = r(g === !0 ? "IGDSReelsPanoOutline24dpIcon.react" : "IGDSReelsPanoOutlineIcon.react"),
            b = r(g === !0 ? "IGDSReelsPanoFilled24dpIcon.react" : "IGDSReelsPanoFilledIcon.react"),
            v = r(g === !0 ? "IGDSUserCirclePrismFilled24Icon.react" : "IGDSUserPrismFilled24Icon.react"),
            S = r(g === !0 ? "IGDSUserCirclePrismOutline24Icon.react" : "IGDSUserPrismOutline24Icon.react"),
            R;
        t[7] === Symbol.for("react.memo_cache_sentinel") ? (R = c(o("PolarisNavigationActionConstants").NAVIGATION_SECTION_LANDING), t[7] = R) : R = t[7];
        var L = a === o("PolarisNavigationActionConstants").NAVIGATION_SECTION_LANDING || a === o("PolarisNavigationActionConstants").NAVIGATION_SECTION_HOME ? h : y,
            E;
        t[8] !== f ? (E = function() {
            return f(o("PolarisNavigationActionConstants").NAVIGATION_SECTION_LANDING)
        }, t[8] = f, t[9] = E) : E = t[9];
        var k;
        t[10] !== n || t[11] !== l || t[12] !== L || t[13] !== E ? (k = s.jsx(r("PolarisMobileNavLoggedInButton.react"), {
            altText: o("PolarisNavigationStrings").HOME_TEXT,
            color: n,
            "data-testid": void 0,
            href: R,
            icon: L,
            onClick: E,
            productAttribution: l
        }), t[10] = n, t[11] = l, t[12] = L, t[13] = E, t[14] = k) : k = t[14];
        var I;
        t[15] === Symbol.for("react.memo_cache_sentinel") ? (I = c(o("PolarisNavigationActionConstants").NAVIGATION_SECTION_DIRECT), t[15] = I) : I = t[15];
        var T = a === o("PolarisNavigationActionConstants").NAVIGATION_SECTION_DIRECT ? r("IGDSMessagesFilledIcon.react") : r("IGDSMessagesOutlineIcon.react"),
            D;
        t[16] !== f ? (D = function() {
            return f(o("PolarisNavigationActionConstants").NAVIGATION_SECTION_DIRECT)
        }, t[16] = f, t[17] = D) : D = t[17];
        var x;
        t[18] !== n || t[19] !== l || t[20] !== D || t[21] !== T ? (x = s.jsx(r("PolarisMobileNavLoggedInButton.react"), {
            altText: o("PolarisNavigationStrings").DIRECT_TEXT,
            color: n,
            "data-testid": void 0,
            href: I,
            icon: T,
            onClick: D,
            productAttribution: l
        }), t[18] = n, t[19] = l, t[20] = D, t[21] = T, t[22] = x) : x = t[22];
        var $ = a === o("PolarisNavigationActionConstants").NAVIGATION_SECTION_REELS ? b : C,
            P;
        t[23] !== f ? (P = function() {
            return f(o("PolarisNavigationActionConstants").NAVIGATION_SECTION_REELS)
        }, t[23] = f, t[24] = P) : P = t[24];
        var N;
        t[25] !== n || t[26] !== l || t[27] !== $ || t[28] !== P ? (N = s.jsx(r("PolarisMobileNavLoggedInButton.react"), {
            altText: o("PolarisNavigationStrings").REELS_TEXT,
            color: n,
            "data-testid": void 0,
            href: o("PolarisRoutes").POLARIS_CLIPS_TAB_PAGE_PATH,
            icon: $,
            onClick: P,
            productAttribution: l
        }), t[25] = n, t[26] = l, t[27] = $, t[28] = P, t[29] = N) : N = t[29];
        var M = a === o("PolarisNavigationActionConstants").NAVIGATION_SECTION_SEARCH_EXPLORE ? r("IGDSSearchPanoFilledIcon.react") : r("IGDSSearchPanoOutlineIcon.react"),
            w;
        t[30] !== f ? (w = function() {
            return f(o("PolarisNavigationActionConstants").NAVIGATION_SECTION_SEARCH_EXPLORE)
        }, t[30] = f, t[31] = w) : w = t[31];
        var A;
        t[32] !== n || t[33] !== l || t[34] !== M || t[35] !== w ? (A = s.jsx(r("PolarisMobileNavLoggedInButton.react"), {
            altText: o("PolarisNavigationStrings").SEARCH_TEXT,
            color: n,
            "data-testid": void 0,
            href: o("PolarisRoutes").DISCOVER_MEDIA_PATH,
            icon: M,
            onClick: w,
            productAttribution: l
        }), t[32] = n, t[33] = l, t[34] = M, t[35] = w, t[36] = A) : A = t[36];
        var F;
        t[37] === Symbol.for("react.memo_cache_sentinel") ? (F = c(o("PolarisNavigationActionConstants").NAVIGATION_SECTION_OWN_PROFILE), t[37] = F) : F = t[37];
        var O = a === o("PolarisNavigationActionConstants").NAVIGATION_SECTION_OWN_PROFILE ? v : S,
            B;
        t[38] !== f ? (B = function() {
            return f(o("PolarisNavigationActionConstants").NAVIGATION_SECTION_OWN_PROFILE)
        }, t[38] = f, t[39] = B) : B = t[39];
        var W;
        t[40] !== n || t[41] !== l || t[42] !== O || t[43] !== B ? (W = s.jsx(r("PolarisMobileNavLoggedInButton.react"), {
            altText: o("PolarisNavigationStrings").PROFILE_TEXT,
            color: n,
            "data-testid": void 0,
            href: F,
            icon: O,
            onClick: B,
            productAttribution: l
        }), t[40] = n, t[41] = l, t[42] = O, t[43] = B, t[44] = W) : W = t[44];
        var q;
        return t[45] !== x || t[46] !== N || t[47] !== A || t[48] !== W || t[49] !== k ? (q = s.jsxs(r("IGDSBox.react"), {
            alignItems: "center",
            "data-testid": void 0,
            direction: "row",
            display: "flex",
            height: "100%",
            position: "relative",
            children: [k, x, N, A, W]
        }), t[45] = x, t[46] = N, t[47] = A, t[48] = W, t[49] = k, t[50] = q) : q = t[50], q
    }
    l.MobileNavLoggedOut = d
}), 98)